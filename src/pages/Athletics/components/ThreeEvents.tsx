import Picture from '../../../components/media/Picture';
import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { athleticsGuide } from '../../../data/sports';
import { sportEntryLink } from '../../../data/entry';

/** In the order of the guide: 100 m, 200 m, long jump. */
const pictures = [photos.offBlocks, photos.bend, photos.pit];

/** One event after another, picture and words changing sides, the name set as large as on a scoreboard. */
export default function ThreeEvents() {
  return (
    <section className="three" aria-label="Three events">
      <div className="section section--white">
        <div className="wrap three__top">
          <SectionHeading title="Three events">Enter one, two or all three on the same form.</SectionHeading>
          <Button to={sportEntryLink('athletics')}>Enter these events</Button>
        </div>
      </div>
      {athleticsGuide.map(({ title, text, rows }, i) => (
        <article key={title} className={`duo three__row${i % 2 ? ' duo--flip' : ''}`}>
          <div className="duo__photo" data-motion="settle"><Picture photo={pictures[i]} sizes="(min-width: 768px) 64vw, 110vw" /></div>
          <div className="duo__text" data-motion={i % 2 ? 'mark' : 'start'}>
            <h3>{title}</h3>
            <p>{text}</p>
            <dl>{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </article>
      ))}
    </section>
  );
}
