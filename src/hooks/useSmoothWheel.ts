import { useEffect } from 'react';

/** Something under the pointer that scrolls by itself, such as the open menu, keeps its own scrolling. */
function scrollsItself(target: EventTarget | null) {
  for (let el = target instanceof Element ? target : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.matches('dialog, textarea, select, iframe')) return true;
    if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
  }
  return false;
}

/** The page glides after a mouse wheel. Trackpads and touch are smooth already and stay as they are. */
export function useSmoothWheel() {
  useEffect(() => {
    const media = (query: string) => window.matchMedia(query).matches;
    if (media('(prefers-reduced-motion: reduce)') || !media('(pointer: fine)')) return;
    let goal = 0;
    let at = 0;
    let last = 0;
    let frame = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const glide = (now: number) => {
      // The same speed on every screen, whatever its refresh rate.
      const passed = Math.min(now - last, 50);
      last = now;
      at += (goal - at) * (1 - Math.exp(-passed / 110));
      const done = Math.abs(goal - at) < 0.5;
      window.scrollTo({ top: done ? goal : at, behavior: 'instant' });
      frame = done ? 0 : requestAnimationFrame(glide);
    };
    const onWheel = (e: WheelEvent) => {
      const step = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(step) < 50 || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.querySelector('dialog[open]') || scrollsItself(e.target)) {
        stop();
        return;
      }
      e.preventDefault();
      if (!frame) {
        goal = at = window.scrollY;
        last = performance.now();
      }
      goal = Math.max(0, Math.min(goal + step, document.documentElement.scrollHeight - window.innerHeight));
      frame ||= requestAnimationFrame(glide);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    // The keyboard, the scroll bar and links take over at once.
    window.addEventListener('keydown', stop);
    window.addEventListener('pointerdown', stop);
    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', stop);
      window.removeEventListener('pointerdown', stop);
    };
  }, []);
}
