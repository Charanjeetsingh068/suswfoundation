import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import type { SportEvent } from '../../../types';

/** The day from the desk to the results, read from top to bottom beside the stopwatch. */
export default function MeetDay({ event }: { event: SportEvent }) {
  return (
    <section className="section section--white">
      <div className="wrap meet">
        <div>
          <SectionHeading title="How a meet runs">A guide to the day. We confirm the details when we reply to your entry.</SectionHeading>
          <ol className="meet__steps" data-motion="start">
            {event.order.map(({ title, text }, i) => <li key={title}><b aria-hidden="true">{i + 1}</b><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
        <div className="meet__photo" data-motion="settle"><Picture photo={photos.stopwatch} sizes="(min-width: 1024px) 62vw, 110vw" /></div>
      </div>
    </section>
  );
}
