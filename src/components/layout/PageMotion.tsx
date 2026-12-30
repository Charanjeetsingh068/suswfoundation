import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { effects } from './motionEffects';

/** Connects data-motion elements to GSAP after the page is shown. Anything already in view stays still. */
export default function PageMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let context: gsap.Context | undefined;
    let stopLeaning = () => {};

    const timer = window.setTimeout(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {});
      // One effect at a time with a pause between, so the page answers to touch while they are prepared.
      const waiting = [...document.querySelectorAll<HTMLElement>('main [data-motion], .site-footer [data-motion]')].filter((el) => el.getBoundingClientRect().top >= window.innerHeight);
      for (const el of waiting) {
        await new Promise((resolve) => window.setTimeout(resolve, 0));
        if (cancelled) return;
        // Someone may have scrolled here meanwhile: what is in view stays.
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        context.add(() => effects[el.dataset.motion ?? '']?.(gsap, [...el.children], el));
      }
      context.add(() => {
        // Artwork tied to the scroll: sideways drift in percent, or turning in degrees.
        // A page header is on screen from the start, so its artwork begins at rest.
        const scrub = (el: Element) => ({ trigger: el.closest('section, header') ?? el, start: el.closest('header, .hero') ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.5 });
        document.querySelectorAll<HTMLElement>('main [data-drift], .site-footer [data-drift]').forEach((el) => {
          gsap.to(el, { xPercent: Number(el.dataset.drift), ease: 'none', scrollTrigger: scrub(el) });
        });
        // The banner film comes closer as the page leaves it.
        document.querySelectorAll<HTMLElement>('main [data-zoom] img, main [data-zoom] video').forEach((el) => {
          gsap.to(el, { scale: 1.18, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: scrub(el) });
        });
        document.querySelectorAll<SVGElement | HTMLElement>('main [data-spin]').forEach((el) => {
          const isHand = el.matches('.stopwatch__hand');
          gsap.to(el, { rotation: Number(el.dataset.spin), ...(isHand && { svgOrigin: '200 255' }), ease: 'none', scrollTrigger: scrub(el) });
        });
      });
      if (window.matchMedia('(pointer: fine)').matches) {
        // The ground behind a drawing gives way a little to the mouse.
        const layers = [...document.querySelectorAll<HTMLElement>('main [data-depth]')];
        const lean = (e: PointerEvent) =>
          layers.forEach((el) => {
            const far = Number(el.dataset.depth);
            gsap.to(el, { x: (0.5 - e.clientX / window.innerWidth) * far, y: (0.5 - e.clientY / window.innerHeight) * far, duration: 0.6, overwrite: 'auto' });
          });
        window.addEventListener('pointermove', lean, { passive: true });
        stopLeaning = () => window.removeEventListener('pointermove', lean);
      }
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stopLeaning();
      context?.revert();
    };
  }, [pathname]);

  return null;
}
