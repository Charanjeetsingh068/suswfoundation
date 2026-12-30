import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Ball from '../../../components/drawings/Ball';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { services } from '../../../data/services';

const main = services.filter(({ onHome }) => onHome);
/** Height of the sticky header; the panels stop under it. */
const HEADER = 92;

/** Where each panel starts on the page. Worked out from the heights, because a panel that has stopped reports the wrong place. */
function starts(list: HTMLElement): number[] {
  let top = list.getBoundingClientRect().top + window.scrollY - HEADER;
  return [...list.children].map((panel) => {
    const at = top;
    top += (panel as HTMLElement).offsetHeight;
    return at;
  });
}

/** One section: the title and an index stay in view on the left while the services slide over each other beside them. */
export default function ServiceStack() {
  const list = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);
  /** On a phone the services are four rows, and this one is open. */
  const [open, setOpen] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      if (!list.current) return;
      const here = window.scrollY + window.innerHeight * 0.4;
      setCurrent(Math.max(0, starts(list.current).filter((start) => start <= here).length - 1));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (i: number) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: starts(list.current!)[i], behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <section className="services has-motion" aria-label="Our services">
      <div className="services__rail">
        <SectionHeading title="Our services">What a player, a parent or a team can come to us for.</SectionHeading>
        <div className="services__index" role="group" aria-label="Go to a service">
          <div className={`services__ball services__ball--${current}`} aria-hidden="true"><Ball /></div>
          {main.map(({ slug, title }, i) => (
            <button key={slug} type="button" aria-current={i === current ? 'true' : undefined} onClick={() => go(i)}>{title}</button>
          ))}
        </div>
      </div>
      <ol className="stack" aria-label="Our services" ref={list}>
        {main.map(({ slug, title, short, includes, photo }, i) => (
          <li key={slug} className={i === open ? 'is-open' : undefined}>
            <button type="button" className="stack__toggle" aria-label={`Show ${title}`} aria-expanded={i === open} onClick={() => setOpen(i)}><ChevronDown aria-hidden="true" /></button>
            <div className="stack__words">
              <h3>{title}</h3>
              <p>{short}</p>
              <ul className="stack__list">{includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="text-link" to={`/services#${slug}`} aria-label={`${title}: details and how to ask`}>Details and how to ask</Link>
            </div>
            <div className="stack__photo"><Picture photo={photo} sizes="90vw" tall={{ when: '(min-width: 640px)', sizes: '(min-width: 1024px) 34vw, 46vw' }} /></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
