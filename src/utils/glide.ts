/** Glides to a part of the page. Slower for a longer way, and it follows the part if pictures above it are still loading. The visitor can always take over. */
export function glideTo(el: Element) {
  const px = (value: string) => parseFloat(value) || 0;
  const room = px(getComputedStyle(document.documentElement).scrollPaddingTop) + px(getComputedStyle(el).scrollMarginTop);
  const goal = () => Math.max(0, Math.min(el.getBoundingClientRect().top + window.scrollY - room, document.documentElement.scrollHeight - window.innerHeight));
  const from = window.scrollY;
  const time = Math.min(1500, 650 + Math.abs(goal() - from) * 0.16);
  const takeOver = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let start = 0;
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    takeOver.forEach((name) => window.removeEventListener(name, stop));
  };
  const step = (now: number) => {
    start ||= now;
    const part = Math.min(1, (now - start) / time);
    const eased = part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2;
    window.scrollTo({ top: from + (goal() - from) * eased, behavior: 'instant' });
    if (part < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  takeOver.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  frame = requestAnimationFrame(step);
  return stop;
}
