import { MessageCircle, Phone } from 'lucide-react';
import { site } from '../../data/site';
import { whatsappLink } from '../../utils/whatsapp';
import Ball from '../drawings/Ball';

/** Stands under a short heading beside a list of questions. The dot of the question mark is a ball that rolls in. */
export default function AskPanel({ message = 'Hello, I have a question about the foundation.' }: { message?: string }) {
  const whatsapp = whatsappLink(site.whatsapp, message);
  return (
    <aside className="ask" aria-label="Ask us directly">
      <div className="ask__mark" aria-hidden="true" data-motion="bounce">
        <svg viewBox="0 0 200 230"><path d="M28 78 A72 72 0 1 1 134 142 Q100 162 100 212" pathLength={1} /></svg>
        <div className="ask__ball"><Ball /></div>
      </div>
      <div className="ask__words">
        <p className="ask__title">Yours is not here?</p>
        <p>Ask us. A person answers, not a machine.</p>
        <ul>
          {site.phone && <li><a href={`tel:${site.phone}`}><Phone aria-hidden="true" /><span>Call <b>{site.phone}</b></span></a></li>}
          {whatsapp && <li><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /><span>Ask on <b>WhatsApp</b></span></a></li>}
        </ul>
      </div>
    </aside>
  );
}
