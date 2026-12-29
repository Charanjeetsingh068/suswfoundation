import { useState } from 'react';
import { site } from '../../data/site';
import { whatsappLink } from '../../utils/whatsapp';
import Button from './Button';
import Facts from './Facts';

export type Rows = [string, string][];
export const detailsMessage = (title: string, rows: Rows) => `${title}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}`;

/** Last step of every form. There is no server, so nothing is sent until the visitor sends it. */
export default function SendDetails({ title, rows, note }: { title: string; rows: Rows; note: string }) {
  const [copied, setCopied] = useState(false);
  const message = detailsMessage(title, rows);
  const link = whatsappLink(site.whatsapp, message);

  const copy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
  };

  return (
    <div className="send">
      <Facts rows={rows} />
      <p className="send__note">{note}</p>
      {!link && <p>Our WhatsApp number will be added here soon. Until then, copy your details and keep them ready.</p>}
      <div className="actions">
        {link && <Button look="cta" href={link}>Send on WhatsApp</Button>}
        <Button look={link ? 'line' : 'cta'} onClick={copy}>Copy details</Button>
      </div>
      <p role="status">{copied ? 'Copied.' : ''}</p>
    </div>
  );
}
