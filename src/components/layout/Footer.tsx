import { Fragment } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { images } from '../../data/images';
import { policies } from '../../data/policies';
import { services } from '../../data/services';
import { site } from '../../data/site';
import { messageFor, whatsappLink } from '../../utils/whatsapp';
import Ball from '../drawings/Ball';
import Maidan from '../drawings/Maidan';
import Wicket from '../drawings/Wicket';
import TricolorDivider from '../ui/TricolorDivider';
import { allPages } from './nav';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { logo } = images;
  const whatsapp = whatsappLink(site.whatsapp, messageFor('/'));
  const ways = [
    { label: 'Call', value: site.phone, href: site.phone && `tel:${site.phone.replace(/[^+\d]/g, '')}`, Icon: Phone },
    { label: 'WhatsApp', value: 'Send a message', href: whatsapp, Icon: MessageCircle },
    { label: 'Email', value: site.email, href: site.email && `mailto:${site.email}`, Icon: Mail },
  ].filter(({ href }) => href);
  return (
    <footer className="site-footer">
      <TricolorDivider />
      <div className="wrap site-footer__in" data-motion="start">
        <div className="site-footer__brand">
          <Link to="/"><img src={logo.src} width={logo.width} height={logo.height} alt={site.name} loading="lazy" /></Link>
          <div>
            <p className="site-footer__name">{site.name}</p>
            <p>{site.about}</p>
          </div>
        </div>
        <nav aria-label="Services" className="site-footer__services">
          <h2>Services</h2>
          <ul>{services.map(({ slug, title }) => <li key={slug}><Link to={`/services#${slug}`}>{title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Pages" className="site-footer__pages">
          <h2>Pages</h2>
          <ul>{allPages.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
        </nav>
        <address>
          <h2>Contact</h2>
          <ul className="footer-ways">
            {ways.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href!} aria-label={`${label}: ${value}`} {...(label === 'WhatsApp' && { target: '_blank', rel: 'noopener noreferrer' })}><Icon aria-hidden="true" /><span>{value.split('@').map((part, i) => <Fragment key={part}>{i > 0 && <><wbr />@</>}{part}</Fragment>)}</span></a>
              </li>
            ))}
          </ul>
          <p className="site-footer__place"><MapPin aria-hidden="true" /><span>{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.pin}</span></p>
          <SocialLinks named />
        </address>
      </div>
      {/* The last thing on every page: evening at the ground, and the ball on its way to the stumps. */}
      <div className="footer-line" aria-hidden="true">
        <Maidan />
        <div className="footer-line__play" data-motion="roll">
          <div className="footer-line__ball"><Ball /></div>
          <Wicket />
        </div>
      </div>
      <div className="site-footer__base"><div className="wrap site-footer__legal">
        <p><span>© 2026 {site.name}</span> <span>Regd. No. {site.regdNo}</span> <span>Developed By <a href="https://entecmedia.com/" target="_blank" rel="noopener">Entec Media</a></span></p>
        <nav aria-label="Policies">
          <ul>{policies.map(({ slug, title }) => <li key={slug}><Link to={`/${slug}`}>{title}</Link></li>)}</ul>
        </nav>
      </div></div>
    </footer>
  );
}
