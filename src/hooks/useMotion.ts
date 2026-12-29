import { useEffect, useRef, type RefObject } from 'react';
import type { gsap as Gsap } from 'gsap';

type Animate = (gsap: typeof Gsap, root: HTMLElement) => void;

/**
 * Runs a GSAP animation once the page is idle. GSAP is downloaded only then.
 * Nothing runs for people who prefer reduced motion.
 */
export function useMotion<T extends HTMLElement>(animate: Animate): RefObject<T> {
  const ref = useRef<T>(null);
  const latest = useRef(animate);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let context: { revert: () => void } | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => latest.current(gsap, root), root);
    };
    const timer = window.setTimeout(start, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      context?.revert();
    };
  }, []);

  return ref;
}
