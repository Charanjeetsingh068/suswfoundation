import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Fragment } from 'react';
import SocialLinks from '../../../components/layout/SocialLinks';
import RunLine from '../../../components/ui/RunLine';
import { addressLine, directionsLink, site } from '../../../data/site';
import { messageFor, whatsappLink } from '../../../utils/whatsapp';

/** Every way to reach us in one strip under the banner. A way that has no number or address yet is left out, and so are social pages. */
export default function Ways() {
  const ways = [
    { label: 'Call', value: site.phone, href: site.phone && `tel:${site.phone}`, Icon: Phone },
    { label: 'WhatsApp', value: site.phone, href: whatsappLink(site.whatsapp, messageFor('/contact')), Icon: MessageCircle },
    { label: 'Email', value: site.email, href: site.email && `mailto:${site.email}`, Icon: Mail },
    { label: 'Visit', value: addressLine, href: directionsLink, Icon: MapPin },
  ].filter(({ href }) => href);
  return (
    <section className="ways-strip">
      <ul className="wrap ways" aria-label="Ways to reach us" data-motion="start">
        {ways.map(({ label, value, href, Icon }) => (
          <li key={label} className="run-row">
            <RunLine />
            <a href={href!} {...(href!.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}><Icon aria-hidden="true" /><span>{label}</span> <b>{value.split('@').map((part, i) => <Fragment key={part}>{i > 0 && <><wbr />@</>}{part}</Fragment>)}</b></a>
          </li>
        ))}
      </ul>
      {site.social.some(({ href }) => href) && <div className="wrap follow"><p>Follow us</p><SocialLinks named /></div>}
    </section>
  );
}
