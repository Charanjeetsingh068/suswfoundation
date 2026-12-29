import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { effects } from './motionEffects';

/** Connects data-motion elements to GSAP after the page is shown. Anything already in view stays still. */
export default function PageMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let context: { revert: () => void } | undefined;

    const timer = window.setTimeout(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        document.querySelectorAll<HTMLElement>('main [data-motion]').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          effects[el.dataset.motion ?? '']?.(gsap, [...el.children], el);
        });
        // Artwork tied to the scroll: sideways drift in percent, or turning in degrees.
        // A page header is on screen from the start, so its artwork begins at rest.
        const scrub = (el: Element) => ({ trigger: el.closest('section, header') ?? el, start: el.closest('header, .hero') ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.5 });
        document.querySelectorAll<HTMLElement>('main [data-drift]').forEach((el) => {
          gsap.to(el, { xPercent: Number(el.dataset.drift), ease: 'none', scrollTrigger: scrub(el) });
        });
        document.querySelectorAll<SVGElement | HTMLElement>('main [data-spin]').forEach((el) => {
          const isHand = el.matches('.stopwatch__hand');
          gsap.to(el, { rotation: Number(el.dataset.spin), ...(isHand && { svgOrigin: '200 255' }), ease: 'none', scrollTrigger: scrub(el) });
        });
      });
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      context?.revert();
    };
  }, [pathname]);

  return null;
}
