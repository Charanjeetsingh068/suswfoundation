import { ArrowUp, Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import { site } from '../../data/site';
import { messageFor, whatsappLink } from '../../utils/whatsapp';

/** Round buttons in the corner. On a phone held upright, Call and WhatsApp share a slim bar at the bottom instead, so nothing lies over the words. */
export default function FloatingActions({ number = site.whatsapp }: { number?: string }) {
  const { pathname } = useLocation();
  const scrolled = useScrolledPast(400);
  const link = whatsappLink(number, messageFor(pathname));
  const aboveBar = pathname.startsWith('/events/');

  const toTop = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <div className={`floating${aboveBar ? ' floating--above-bar' : ' floating--bar'}${scrolled ? '' : ' floating--start'}`}>
      {scrolled && (
        <button className="floating__top" type="button" aria-label="Back to top" onClick={toTop}>
          <ArrowUp aria-hidden="true" />
        </button>
      )}
      {!aboveBar && site.phone && (
        <a className="floating__call" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} aria-label="Call us"><Phone aria-hidden="true" /><span>Call</span></a>
      )}
      {link && (
        <a className="floating__whatsapp" href={link} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42" />
          </svg>
          <span>WhatsApp</span>
        </a>
      )}
    </div>
  );
}
