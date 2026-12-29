import { Menu, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { images } from '../../data/images';
import Button from '../ui/Button';
import ContactLinks from './ContactLinks';
import { mainNav } from './nav';
import SocialLinks from './SocialLinks';

/** Menu button and side panel for screens too narrow for the full menu. */
export default function MobileMenu() {
  // The native dialog traps focus and closes on Esc by itself.
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const { logoHeader } = images;

  useEffect(() => {
    const dialog = menu.current;
    if (!dialog) return;
    // The dialog's own box is only hit outside the panel; a link closes the menu as it opens its page.
    const onClick = ({ target }: MouseEvent) => {
      if (target === dialog || (target as Element).closest('a')) dialog.close();
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && dialog.close();
    dialog.addEventListener('click', onClick);
    wide.addEventListener('change', onWide);
    return () => {
      dialog.removeEventListener('click', onClick);
      wide.removeEventListener('change', onWide);
    };
  }, []);

  return (
    <>
      <button className="icon-button site-header__menu" type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <Menu aria-hidden="true" />
      </button>
      <dialog className="drawer" ref={menu} aria-label="Menu">
        <div className="drawer__panel">
          <div className="drawer__head">
            <img src={logoHeader.src} width={logoHeader.width} height={logoHeader.height} alt="" />
            <button className="icon-button" type="button" aria-label="Close menu" onClick={close}>
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="drawer__body">
            <nav aria-label="All pages">
              {mainNav.map(({ label, to }) => <NavLink key={to} to={to}>{label}</NavLink>)}
            </nav>
            <ContactLinks />
            <SocialLinks />
          </div>
          <div className="drawer__foot"><Button look="cta" to="/register">Register</Button></div>
        </div>
      </dialog>
    </>
  );
}
