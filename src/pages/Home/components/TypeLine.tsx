import { useEffect, useState } from 'react';

interface Props {
  lead: string;
  /** Typed one after the other. */
  words: string[];
  /** The line it ends on. */
  full: string;
}

/** Every step of the typing, with the time it stays on screen. */
function steps(words: string[], full: string): [string, number][] {
  const typed = (word: string, speed: number): [string, number][] => [...word].map((_, i) => [word.slice(0, i + 1), speed]);
  return [
    ...words.flatMap((word): [string, number][] => [...typed(word, 55), [word, 450], ...typed(word, 20).reverse(), ['', 80]]),
    ...typed(full, 35),
  ];
}

/** A line that types itself once and then rests. The full line is always in the page, so nothing moves and nothing is lost. */
export default function TypeLine({ lead, words, full }: Props) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const all = steps(words, full);
    let timer = 0;
    const show = (i: number) => {
      if (i === all.length) return setNow(null);
      setNow(all[i][0]);
      timer = window.setTimeout(() => show(i + 1), all[i][1]);
    };
    timer = window.setTimeout(() => show(0), 0);
    return () => window.clearTimeout(timer);
  }, [words, full]);

  return (
    <p className={`type${now === null ? '' : ' type--on'}`}>
      {lead}{' '}
      <span className="type__box">
        <span className="type__full">{full}</span>
        {now !== null && <span className="type__now" aria-hidden="true">{now}</span>}
      </span>
    </p>
  );
}
