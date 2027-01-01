<?php
// Takes the form of Contact, Register and Get involved and sends it to our mailbox.
// The mailbox password is NOT here. It stands in susw-mail.php, one folder above public_html,
// where no visitor can reach it. Example: docs/susw-mail.example.php.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function answer(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** One line of text, without anything that could start a new mail header. */
function line($value, int $max): string
{
    $text = is_string($value) ? preg_replace('/[\p{Cc}\s]+/u', ' ', $value) : '';
    return is_string($text) && preg_match('/^.{1,' . $max . '}$/u', trim($text)) ? trim($text) : '';
}

/** Counts one more try under this name. False when there were too many within the time. */
function allowed(string $name, int $most, int $seconds): bool
{
    $folder = sys_get_temp_dir() . '/susw-form';
    if (!is_dir($folder)) @mkdir($folder, 0700, true);
    $file = @fopen($folder . '/' . hash('sha256', $name), 'c+');
    if (!$file) return true;
    flock($file, LOCK_EX);
    $now = time();
    $tries = array_filter(explode(',', (string) stream_get_contents($file)), fn ($at) => (int) $at > $now - $seconds);
    $ok = count($tries) < $most;
    if ($ok) $tries[] = $now;
    ftruncate($file, 0);
    rewind($file);
    fwrite($file, implode(',', $tries));
    fclose($file);
    return $ok;
}

/** Plain letters stay plain: spam filters distrust a subject that is encoded without need. */
function subject_line(string $subject): string
{
    if (preg_match('/^[\x20-\x7E]+$/D', $subject) && strpos($subject, '=?') === false) return wordwrap($subject, 65, "\r\n ");
    $parts = array_chunk(preg_split('//u', $subject, -1, PREG_SPLIT_NO_EMPTY), 10);
    return implode("\r\n ", array_map(fn ($part) => '=?UTF-8?B?' . base64_encode(implode('', $part)) . '?=', $parts));
}

/** Sends one plain text mail over an encrypted, checked connection. */
function send_mail(array $mailbox, string $subject, string $text): void
{
    $server = $mailbox['server'];
    $connection = stream_socket_client("ssl://$server:{$mailbox['port']}", $code, $why, 15, STREAM_CLIENT_CONNECT, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $server]]));
    if (!$connection) throw new RuntimeException("no connection: $why");
    stream_set_timeout($connection, 15);
    $say = function (?string $words, int $expect, string $step) use ($connection): void {
        if ($words !== null) fwrite($connection, $words . "\r\n");
        do {
            $reply = fgets($connection, 1024);
            if ($reply === false) throw new RuntimeException("$step: no reply");
        } while (($reply[3] ?? ' ') === '-');
        if ((int) $reply !== $expect) throw new RuntimeException("$step: " . trim($reply));
    };
    $user = $mailbox['user'];
    $host = substr((string) strrchr($user, '@'), 1);
    $say(null, 220, 'greeting');
    $say("EHLO $host", 250, 'EHLO');
    $say('AUTH LOGIN', 334, 'login');
    $say(base64_encode($user), 334, 'login name');
    $say(base64_encode($mailbox['password']), 235, 'password');
    $say("MAIL FROM:<$user>", 250, 'sender');
    $say("RCPT TO:<{$mailbox['to']}>", 250, 'receiver');
    $say('DATA', 354, 'DATA');
    $say(implode("\r\n", [
        'Date: ' . date('r'),
        "From: Foundation website <$user>",
        "To: <{$mailbox['to']}>",
        'Subject: ' . subject_line($subject),
        'Message-ID: <' . bin2hex(random_bytes(16)) . "@$host>",
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: quoted-printable',
        '',
        // A line that starts with a dot gets a second one: a single dot would end the mail.
        preg_replace('/^\./m', '..', quoted_printable_encode(preg_replace('/\r\n|\r|\n/', "\r\n", $text))),
        '.',
    ]), 250, 'message');
    fwrite($connection, "QUIT\r\n");
    fclose($connection);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') answer(405, ['ok' => false, 'why' => 'method']);
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if (!$origin || $origin !== preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) answer(403, ['ok' => false, 'why' => 'origin']);

$form = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($form)) answer(400, ['ok' => false, 'why' => 'form']);
// People do not see this field. Only a robot fills it in, and it need not know that we noticed.
if (!empty($form['website'])) answer(200, ['ok' => true]);

$subject = line($form['subject'] ?? null, 120);
$name = line($form['name'] ?? null, 100);
$mobile = is_string($form['mobile'] ?? null) ? trim($form['mobile']) : '';
$page = $form['page'] ?? '';
$message = is_string($form['message'] ?? null) ? trim($form['message']) : '';
if (!$subject || !$name || !preg_match('/^[6-9]\d{9}$/D', $mobile) || !in_array($page, ['Contact', 'Register', 'Get involved'], true) || !preg_match('/^.{0,500}$/Dsu', $message)) {
    answer(422, ['ok' => false, 'why' => 'form']);
}

$file = dirname((string) realpath($_SERVER['DOCUMENT_ROOT'] ?? '')) . '/susw-mail.php';
$mailbox = is_file($file) ? include $file : null;
if (!is_array($mailbox) || empty($mailbox['user']) || empty($mailbox['password'])) answer(503, ['ok' => false, 'why' => 'setup']);
$mailbox += ['server' => 'smtp.hostinger.com', 'port' => 465, 'to' => $mailbox['user']];

// The free mailbox sends about 100 mails a day.
if (!allowed('visitor ' . ($_SERVER['REMOTE_ADDR'] ?? ''), 10, 600) || !allowed('everybody', 90, 86400)) answer(429, ['ok' => false, 'why' => 'busy']);

try {
    send_mail($mailbox, "$subject ($name)", implode("\n", array_filter(["About: $subject", "Name: $name", "Mobile: $mobile", $message === '' ? '' : "\nMessage:\n$message", "\nFilled in on the page: $page"])));
} catch (Throwable $problem) {
    error_log('Website form: ' . $problem->getMessage());
    answer(502, ['ok' => false, 'why' => 'mail']);
}
answer(200, ['ok' => true]);
