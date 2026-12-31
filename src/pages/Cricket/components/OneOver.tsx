import { useEffect, useRef, useState } from 'react';
import Ball from '../../../components/drawings/Ball';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { cricketOver } from '../../../data/sports';

/** In the order of the balls. */
const pictures = [photos.twoSides, photos.ballOnBat, photos.seam, photos.pastBat, photos.bails, photos.backToCrease];

/** One over, six balls, six things to know. From a tablet on it fills the screen and stays: every stretch of scroll bowls the next ball, with its picture and its number. */
export default function OneOver() {
  const over = useRef<HTMLElement>(null);
  const [ball, setBall] = useState(0);

  useEffect(() => {
    const read = () => {
      const { top, height } = over.current!.getBoundingClientRect();
      const part = -top / Math.max(1, height - window.innerHeight);
      setBall(Math.min(5, Math.max(0, Math.floor(part * 6))));
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);

  return (
    <section className="over" aria-label="Cricket in six balls" ref={over}>
      <div className="over__pin">
        <SectionHeading title="Cricket in six balls">New to the game? One over tells you all you need.</SectionHeading>
        {cricketOver.map(({ big, title, text }, i) => (
          <article key={title}>
            <div className={`over__photo${i <= ball ? ' is-bowled' : ''}`}><Picture photo={pictures[i]} sizes="(min-width: 1024px) 66vw, (min-width: 768px) 100vw, 50vw" /></div>
            <div className={`over__text${i === ball ? ' is-now' : i < ball ? ' is-past' : ''}`}>
              <p className="over__ball">Ball {i + 1} of 6</p>
              <p className="over__big">{big}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
        <div className="over__count" aria-hidden="true">
          {cricketOver.map(({ title }, i) => <span key={title} className={i <= ball ? 'is-bowled' : undefined}><Ball /></span>)}
        </div>
      </div>
    </section>
  );
}
