import { Link, NavLink } from 'react-router-dom';
import { images } from '../../data/images';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import Runner from '../drawings/Runner';
import Button from '../ui/Button';
import MobileMenu from './MobileMenu';
import { mainNav } from './nav';

export default function Header() {
  // A large logo at the top of the page; a smaller one once the top bar and that extra height have scrolled away.
  const compact = useScrolledPast(110);
  const { logoHeader } = images;

  return (
    <header className={`site-header${compact ? ' site-header--compact' : ''}`}>
      <div className="wrap site-header__in">
        <Link className="brand" to="/">
          <img src={logoHeader.src} srcSet={logoHeader.srcSet} sizes={logoHeader.sizes} width={logoHeader.width} height={logoHeader.height} alt={logoHeader.alt} />
        </Link>
        <nav className="site-nav" aria-label="Main">
          {mainNav.map(({ label, to }) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <Button to="/register">Register</Button>
        <MobileMenu />
      </div>
      {/* The page is a 100 m lane: the runner moves with the scroll. Drawn by CSS alone. */}
      <div className="read-lane" aria-hidden="true"><i /><div><Runner who="man" /></div></div>
    </header>
  );
}
