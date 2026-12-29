import type { gsap as Gsap } from 'gsap';

type Effect = (gsap: typeof Gsap, items: Element[], trigger: Element) => void;
const once = (trigger: Element) => ({ trigger, start: 'top 88%', once: true });

/** Scroll effects. Use one with data-motion="name" on the element whose children should move. */
export const effects: Record<string, Effect> = {
  /** A title comes up word by word; the text under it follows. */
  words: (gsap, items, trigger) => {
    const [title, ...rest] = items;
    const line = gsap.timeline({ scrollTrigger: once(trigger) });
    line.from(title.querySelectorAll('.word > span'), { yPercent: 115, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'all' });
    if (rest.length) line.from(rest, { opacity: 0, x: -24, duration: 0.4, stagger: 0.08, clearProps: 'all' }, '-=0.3');
  },
  /** Rows come in from the left like runners leaving the blocks. */
  start: (gsap, items, trigger) =>
    gsap.from(items, { x: -48, opacity: 0, duration: 0.5, stagger: 0.09, ease: 'power3.out', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Numbers or boxes are chalked in one after another. */
  chalk: (gsap, items, trigger) =>
    gsap.from(items, { opacity: 0, duration: 0.15, stagger: 0.03, ease: 'none', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Board plates turn over like a split-flap display. */
  flap: (gsap, items, trigger) =>
    gsap.from(items, { rotationX: -90, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%', duration: 0.45, stagger: 0.07, ease: 'power2.out', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Runners in their lanes, each at a different speed, tied to the scroll. */
  lanes: (gsap, items, trigger) =>
    items.forEach((item, i) => {
      const runner = item.querySelector('.runner');
      if (runner) gsap.from(runner, { x: () => -(0.12 + ((i * 3) % 5) * 0.05) * item.clientWidth * (item.clientWidth < 768 ? 0.5 : 1), ease: 'none', scrollTrigger: { trigger, start: 'top 90%', end: 'top 15%', scrub: 0.5 } });
    }),
  /** Portraits open from the bottom edge. */
  shutter: (gsap, items, trigger) =>
    gsap.from(items, { clipPath: 'inset(100% 0 0 0)', duration: 0.6, stagger: 0.07, ease: 'power2.inOut', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** For the legacy sections only: a slow, still fade. */
  quiet: (gsap, items, trigger) =>
    gsap.from(items, { opacity: 0, duration: 1.4, stagger: 0.25, ease: 'none', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Text is uncovered from left to right, like a line being marked. */
  mark: (gsap, items, trigger) =>
    gsap.from(items, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, stagger: 0.12, ease: 'power2.inOut', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** The closing title: each lane runs in at its own speed, tied to the scroll. */
  race: (gsap, items, trigger) =>
    items.forEach((item, i) => {
      gsap.from(item.querySelector('.lane__go'), { x: () => -trigger.clientWidth * [0.55, 0.95, 0.75][i % 3], ease: 'none', scrollTrigger: { trigger, start: 'top 95%', end: 'top 60%', scrub: 0.4 } });
      gsap.from(item.querySelectorAll('.ball'), { rotation: -540, ease: 'none', scrollTrigger: { trigger, start: 'top 95%', end: 'top 60%', scrub: 0.4 } });
    }),
  /** Icons are drawn line by line; the words beside them stay still. */
  draw: (gsap, items, trigger) =>
    items.forEach((item, i) => {
      const line = gsap.timeline({ scrollTrigger: once(trigger), delay: i * 0.12 });
      item.querySelectorAll<SVGGeometryElement>('svg > *').forEach((part) => {
        const long = part.getTotalLength();
        line.from(part, { strokeDasharray: long, strokeDashoffset: long, duration: 0.8, ease: 'power2.inOut', clearProps: 'all' }, 0);
      });
    }),
  /** The question mark is written, then its ball drops in. */
  bounce: (gsap, items, trigger) => {
    const line = gsap.timeline({ scrollTrigger: { ...once(trigger), start: 'top 80%' } });
    line.from(items[0].querySelector('path'), { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.8, ease: 'power2.inOut', clearProps: 'all' });
    line.from(items[1], { y: -260, opacity: 0, rotation: -200, duration: 1, ease: 'bounce.out', clearProps: 'all' }, '-=0.1');
  },
  /** The last ball of the page rolls along the line to the stumps. */
  roll: (gsap, items, trigger) =>
    gsap.from(items[0], { x: () => -trigger.clientWidth * 0.7, rotation: -900, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'max', scrub: 0.5 } }),
};
