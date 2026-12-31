import { useEffect, useRef, useState } from 'react';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import type { Photo } from '../../../types';

/** The day at the ground. The step you are reading is marked as the page scrolls. */
export default function DaySteps({ steps, photo }: { steps: { title: string; text: string }[]; photo: Photo }) {
  const list = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!list.current || !('IntersectionObserver' in window)) return;
    const items = [...list.current.children];
    // A thin line across the middle of the screen: the step on it is the one being read.
    const watch = new IntersectionObserver((seen) => seen.forEach(({ isIntersecting, target }) => isIntersecting && setNow(items.indexOf(target))), { rootMargin: '-50% 0px -49% 0px' });
    items.forEach((item) => watch.observe(item));
    return () => watch.disconnect();
  }, []);

  return (
    <section className="section section--mown">
      <div className="wrap day">
        <div className="day__head">
          <SectionHeading title="Your day at the ground">A guide. We confirm the details when we reply to your entry.</SectionHeading>
          <div className="day__photo" data-motion="settle"><Picture photo={photo} sizes="(min-width: 1024px) 50vw, 110vw" /></div>
        </div>
        <ol className="day__steps" ref={list}>
          {steps.map(({ title, text }, i) => <li key={title} className={i === now ? 'is-now' : undefined}><b aria-hidden="true">{i + 1}</b><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
