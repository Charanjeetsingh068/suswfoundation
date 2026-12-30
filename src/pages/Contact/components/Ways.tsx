import { Fragment } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import RunLine from '../../../components/ui/RunLine';
import { site } from '../../../data/site';
import { messageFor, whatsappLink } from '../../../utils/whatsapp';

/** Three ways in one row. A way that has no number or address yet is left out. */
export default function Ways() {
  const whatsapp = whatsappLink(site.whatsapp, messageFor('/contact'));
  const ways = [
    { label: 'Call', value: site.phone, href: site.phone && `tel:${site.phone}`, Icon: Phone },
    { label: 'WhatsApp', value: site.phone, href: whatsapp, Icon: MessageCircle },
    { label: 'Email', value: site.email, href: site.email && `mailto:${site.email}`, Icon: Mail },
  ].filter(({ href }) => href);
  return (
    <section className="section section--white">
      <ul className="wrap ways" aria-label="Ways to reach us" data-motion="start">
        {ways.map(({ label, value, href, Icon }) => (
          <li key={label} className="run-row">
            <RunLine />
            <a href={href!} {...(label === 'WhatsApp' && { target: '_blank', rel: 'noopener noreferrer' })}><Icon aria-hidden="true" /><span>{label}</span> <b>{value.split('@').map((part, i) => <Fragment key={part}>{i > 0 && <><wbr />@</>}{part}</Fragment>)}</b></a>
          </li>
        ))}
      </ul>
    </section>
  );
}
