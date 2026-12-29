import { Link } from 'react-router-dom';
import { policies } from '../../data/policies';
import { site } from '../../data/site';
import { orTba } from '../../utils/format';
import TricolorDivider from '../ui/TricolorDivider';
import { mainNav } from './nav';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="site-footer">
      <TricolorDivider />
      <div className="wrap site-footer__in">
        <div className="site-footer__name">
          <p className="site-footer__motto">{site.motto}</p>
          <p>{site.name}</p>
          <p>Regd. No. {site.regdNo}</p>
        </div>
        <address>
          <h2>Office</h2>
          <p>{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.pin}</p>
          <p>Phone: {site.phone ? <a href={`tel:${site.phone}`}>{site.phone}</a> : orTba(site.phone)}</p>
          <p>Email: {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : orTba(site.email)}</p>
          <SocialLinks />
        </address>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          <ul>{mainNav.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Policies">
          <h2>Policies</h2>
          <ul>{policies.map(({ slug, title }) => <li key={slug}><Link to={`/${slug}`}>{title}</Link></li>)}</ul>
        </nav>
      </div>
    </footer>
  );
}
