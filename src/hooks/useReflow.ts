import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

type Moving = Document & { startViewTransition?: (change: () => void) => unknown };

/**
 * A choice that rearranges a list. Items of a list with the class `flow`, each with its own `--shot`, travel to their new place.
 * On a phone, with less motion asked for, or in an older browser the list simply changes.
 */
export function useReflow<T>(first: T): [T, (to: T) => void] {
  const [value, setValue] = useState(first);
  const fresh = useRef(true);

  // The page below has moved up or down: its scroll effects are measured again.
  useEffect(() => {
    if (fresh.current) { fresh.current = false; return; }
    void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => { if (ScrollTrigger.getAll().length) ScrollTrigger.refresh(); });
  }, [value]);

  const change = (to: T) => {
    const page = document as Moving;
    const roomy = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
    if (to !== value && roomy && page.startViewTransition) page.startViewTransition(() => flushSync(() => setValue(to)));
    else setValue(to);
  };
  return [value, change];
}
