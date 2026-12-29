export function whatsappLink(number: string, message: string): string | null {
  const digits = number.replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}

const topics: [string, string][] = [
  ['/cricket', 'I would like to know about the cricket tournament.'],
  ['/athletics', 'I would like to know about the athletics meet.'],
  ['/events', 'I would like to know about your next event.'],
  ['/register', 'I need help with registration.'],
  ['/services', 'I would like to know about your services.'],
  ['/get-involved', 'I would like to sponsor or support the foundation.'],
];

export function messageFor(path: string): string {
  const topic = topics.find(([prefix]) => path.startsWith(prefix));
  return `Namaste, ${topic ? topic[1] : 'I have a question about the foundation.'}`;
}
