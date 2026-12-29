import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { images } from '../../data/images';
import { policies } from '../../data/policies';
import { services } from '../../data/services';
import { site } from '../../data/site';
import { messageFor, whatsappLink } from '../../utils/whatsapp';
import Ball from '../drawings/Ball';
import Wicket from '../drawings/Wicket';
import Button from '../ui/Button';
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
      <div className="site-footer__brand">
        <div className="wrap">
          <Link to="/"><img src={logo.src} width={logo.width} height={logo.height} alt={site.name} loading="lazy" /></Link>
          <div>
            <p className="site-footer__name">{site.name}</p>
            <p>{site.about}</p>
          </div>
          <div className="actions">
            <Button to="/register">Register</Button>
            <Button to="/get-involved">Support a player</Button>
          </div>
        </div>
      </div>
      <ul className="footer-ways" aria-label="Contact" data-motion="flap">
        {ways.map(({ label, value, href, Icon }) => (
          <li key={label}>
            <a href={href!} {...(label === 'WhatsApp' && { target: '_blank', rel: 'noopener noreferrer' })}>
              <Icon aria-hidden="true" />
              <span>{label} <b>{value}</b></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="wrap site-footer__in" data-motion="start">
        <address>
          <h2>Office</h2>
          <p className="site-footer__place"><MapPin aria-hidden="true" /><span>{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.pin}</span></p>
          <p><Link to="/contact#form">Write to us</Link></p>
          <SocialLinks />
        </address>
        <nav aria-label="Services" className="site-footer__services">
          <h2>Services</h2>
          <ul>{services.map(({ slug, title }) => <li key={slug}><Link to={`/services#${slug}`}>{title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Pages" className="site-footer__pages">
          <h2>Pages</h2>
          <ul>{allPages.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="footer-line" aria-hidden="true" data-motion="roll">
        <div className="footer-line__ball"><Ball /></div>
        <Wicket />
      </div>
      <div className="wrap site-footer__legal">
        <p><span>© 2026 {site.name}</span> <span>Regd. No. {site.regdNo}</span></p>
        <nav aria-label="Policies">
          <ul>{policies.map(({ slug, title }) => <li key={slug}><Link to={`/${slug}`}>{title}</Link></li>)}</ul>
        </nav>
      </div>
    </footer>
  );
}
