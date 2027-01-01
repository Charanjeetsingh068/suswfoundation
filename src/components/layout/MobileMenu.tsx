import { Menu, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { images } from '../../data/images';
import Button from '../ui/Button';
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
    // A swipe towards the edge it came from closes it; scrolling the list does not.
    let from = { x: 0, y: 0 };
    const onTouchStart = ({ touches: [t] }: TouchEvent) => {
      from = { x: t.clientX, y: t.clientY };
    };
    const onTouchEnd = ({ changedTouches: [t] }: TouchEvent) => {
      const across = t.clientX - from.x;
      if (across > 60 && across > 2 * Math.abs(t.clientY - from.y)) dialog.close();
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && dialog.close();
    dialog.addEventListener('click', onClick);
    dialog.addEventListener('touchstart', onTouchStart, { passive: true });
    dialog.addEventListener('touchend', onTouchEnd, { passive: true });
    wide.addEventListener('change', onWide);
    return () => {
      dialog.removeEventListener('click', onClick);
      dialog.removeEventListener('touchstart', onTouchStart);
      dialog.removeEventListener('touchend', onTouchEnd);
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
            <img src={logoHeader.src} srcSet={logoHeader.srcSet} sizes={logoHeader.sizes} width={logoHeader.width} height={logoHeader.height} alt="" />
            <button className="icon-button" type="button" aria-label="Close menu" onClick={close}>
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="drawer__body">
            <nav aria-label="All pages">
              <NavLink to="/" end>Home</NavLink>
              {mainNav.map(({ label, to }) => <NavLink key={to} to={to}>{label}</NavLink>)}
            </nav>
            <SocialLinks />
          </div>
          <div className="drawer__foot"><Button look="cta" to="/register">Register</Button></div>
        </div>
      </dialog>
    </>
  );
}
