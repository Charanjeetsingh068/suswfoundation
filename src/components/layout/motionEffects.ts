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
  /** A statement is read out: its words come up to full strength one after another with the scroll. */
  light: (gsap, items, trigger) =>
    gsap.from(items, { opacity: 0.28, stagger: 0.1, duration: 0.3, ease: 'none', scrollTrigger: { trigger, start: 'top 85%', end: 'bottom 55%', scrub: 0.4 } }),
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
  /** A photograph opens to its full frame, then settles into it with the scroll. */
  settle: (gsap, items, trigger) => {
    gsap.from(trigger, { clipPath: 'inset(16% 12% 16% 12%)', duration: 1, ease: 'power3.out', clearProps: 'clipPath', scrollTrigger: once(trigger) });
    gsap.from(items[0].querySelector('img'), { scale: 1.22, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom 60%', scrub: 0.5 } });
  },
  /** A wall of photographs: each one slides inside its own frame at its own speed. */
  glide: (gsap, items) =>
    items.forEach((item, i) => {
      const far = [7, 12, 9][i % 3];
      gsap.fromTo(item.querySelector('img'), { yPercent: -far, scale: 1.26 }, { yPercent: far, scale: 1.26, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      gsap.from(item, { opacity: 0, x: i % 2 ? 60 : -60, duration: 0.7, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: once(item) });
    }),
  /** An entry ticket: the photograph opens, the facts follow, and the stub is torn a little way off and settles back. */
  tear: (gsap, items, trigger) => {
    const [photo, main, stub] = items;
    const line = gsap.timeline({ scrollTrigger: once(trigger) });
    line.from(photo, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'power3.inOut', clearProps: 'all' });
    line.from(main.children, { opacity: 0, x: -20, duration: 0.4, stagger: 0.06, clearProps: 'all' }, '-=0.35');
    line.from(stub, { opacity: 0, x: 48, duration: 0.6, ease: 'back.out(1.6)', clearProps: 'all' }, '-=0.4');
  },
  /** A story comes off the press: the picture rolls out from the top, then the lines under it. */
  press: (gsap, items, trigger) => {
    const [photo, text] = items;
    const line = gsap.timeline({ scrollTrigger: once(trigger) });
    line.from(photo, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power2.inOut', clearProps: 'all' });
    line.from(text.children, { opacity: 0, y: 14, duration: 0.35, stagger: 0.07, clearProps: 'all' }, '-=0.25');
  },
  /** Portraits open from the bottom edge. */
  shutter: (gsap, items, trigger) =>
    gsap.from(items, { clipPath: 'inset(100% 0 0 0)', duration: 0.6, stagger: 0.07, ease: 'power2.inOut', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** For the legacy sections only: a slow, still fade. */
  quiet: (gsap, items, trigger) =>
    gsap.from(items, { opacity: 0, duration: 1.4, stagger: 0.25, ease: 'none', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** Text is uncovered from left to right, like a line being marked. */
  mark: (gsap, items, trigger) =>
    gsap.from(items, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, stagger: 0.12, ease: 'power2.inOut', clearProps: 'all', scrollTrigger: once(trigger) }),
  /** The last metres of a race: the scroll carries every lane to the finish line, and the runners stride for a few seconds each time they come into view. */
  race: (gsap, items, trigger) => {
    const line = () => trigger.clientWidth - parseFloat(getComputedStyle(trigger.parentElement!, '::after').right);
    items.forEach((item, i) => {
      const go = item.querySelector<HTMLElement>('.lane__go')!;
      const figure = go.querySelector('svg')!;
      const scroll = { trigger, start: 'top 100%', end: 'clamp(top 12%)', scrub: 0.6, invalidateOnRefresh: true };
      gsap.fromTo(
        go,
        { x: () => -trigger.clientWidth * [0.4, 0.55, 0.65][i % 3] },
        { x: () => line() - go.offsetLeft - figure.getBoundingClientRect().width - trigger.clientWidth * [0.06, 0, 0.12][i % 3], ease: 'none', scrollTrigger: scroll },
      );
      // A lane holds a ball or a runner, not both.
      const ball = item.querySelector('.ball');
      const runner = item.querySelector('.runner');
      if (ball) gsap.from(ball, { rotation: -720, ease: 'none', scrollTrigger: scroll });
      if (runner) gsap.fromTo(runner, { yPercent: 0 }, { yPercent: -7, duration: 0.16, repeat: 25, yoyo: true, ease: 'sine.out', delay: i * 0.05, scrollTrigger: { trigger, start: 'top 90%', end: 'bottom top', toggleActions: 'restart none restart none' } });
    });
  },
  /** The way back after an injury: the line is walked with the scroll, and the runner is on their feet at its end. */
  recover: (gsap, items, trigger) => {
    const scroll = { trigger, start: 'top 85%', end: 'top 35%', scrub: 0.6 };
    gsap.from(items[0].querySelector('i'), { [window.innerWidth < 768 ? 'scaleY' : 'scaleX']: 0, ease: 'none', scrollTrigger: scroll });
    gsap.from(items[0].querySelector('.runner'), { x: () => -trigger.clientWidth * 0.9, ease: 'none', scrollTrigger: { ...scroll, invalidateOnRefresh: true } });
  },
  /** One ball rolls the length of the ground with the scroll, ticks each step as it passes, and takes the bails off. */
  delivery: (gsap, items, trigger) => {
    const [ground, list] = items;
    const steps = [...list.children];
    const bails = ground.querySelectorAll('.wicket rect:nth-of-type(n + 4)');
    const tick = (part: number) => steps.forEach((step, i) => step.classList.toggle('is-done', part * steps.length > i + 0.05));
    const line = gsap.timeline({
      scrollTrigger: { trigger, start: 'top 85%', end: 'top 25%', scrub: 0.5, invalidateOnRefresh: true, onUpdate: ({ progress }) => tick(progress / 0.85) },
    });
    line.from(ground.querySelector('.ball'), { x: () => 80 - ground.clientWidth, rotation: -1440, duration: 0.85, ease: 'none' });
    line.to(bails, { y: -46, x: (i: number) => (i ? 40 : -30), rotation: (i: number) => (i ? 70 : -60), duration: 0.15, ease: 'power2.out' });
  },
  /** Eleven fielders stand in a huddle and run out to their places. The run itself is the CSS transition of the field. */
  spread: (gsap, _items, trigger) => {
    trigger.classList.add('is-huddled');
    gsap.to({}, { duration: 0.01, scrollTrigger: { trigger, start: 'top 65%', once: true, onEnter: () => trigger.classList.remove('is-huddled') } });
  },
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
