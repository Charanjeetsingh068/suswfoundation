import type { gsap as Gsap } from 'gsap';

type Effect = (gsap: typeof Gsap, items: Element[], trigger: Element) => void;
const once = (trigger: Element) => ({ trigger, start: 'top 88%', once: true });

/** Scroll effects. Use one with data-motion="name" on the element whose children should move. */
export const effects: Record<string, Effect> = {
  /** Rows come in from the left like runners leaving the blocks. */
  start: (gsap, items, trigger) =>
    gsap.from(items, { x: -48, opacity: 0, duration: 0.5, stagger: 0.09, ease: 'power3.out', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Numbers or boxes are chalked in one after another. */
  chalk: (gsap, items, trigger) =>
    gsap.from(items, { opacity: 0, duration: 0.15, stagger: 0.03, ease: 'none', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Portraits open from the bottom edge. */
  shutter: (gsap, items, trigger) =>
    gsap.from(items, { clipPath: 'inset(100% 0 0 0)', duration: 0.6, stagger: 0.07, ease: 'power2.inOut', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** For the legacy sections only: a slow, still fade. */
  quiet: (gsap, items, trigger) =>
    gsap.from(items, { opacity: 0, duration: 1.4, stagger: 0.25, ease: 'none', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Text is uncovered from left to right, like a line being marked. */
  mark: (gsap, items, trigger) =>
    gsap.from(items, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, stagger: 0.12, ease: 'power2.inOut', clearProps: 'all', scrollTrigger: once(trigger) }),
};
