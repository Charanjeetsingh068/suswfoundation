import RunLine from '../../../components/ui/RunLine';
import { site } from '../../../data/site';
import { messageFor, whatsappLink } from '../../../utils/whatsapp';

/** Three large links. A way that has no number or address yet is left out. */
export default function Ways() {
  const whatsapp = whatsappLink(site.whatsapp, messageFor('/contact'));
  const ways = [
    { label: 'Call', value: site.phone, href: site.phone && `tel:${site.phone}` },
    { label: 'WhatsApp', value: site.phone, href: whatsapp },
    { label: 'Email', value: site.email, href: site.email && `mailto:${site.email}` },
  ].filter(({ href }) => href);
  return (
    <section className="section section--white">
      <ul className="wrap ways" aria-label="Ways to reach us" data-motion="start">
        {ways.map(({ label, value, href }) => (
          <li key={label} className="run-row">
            <RunLine />
            <a href={href!} {...(label === 'WhatsApp' && { target: '_blank', rel: 'noopener noreferrer' })}><span>{label}</span> <b>{value}</b></a>
          </li>
        ))}
      </ul>
    </section>
  );
}
