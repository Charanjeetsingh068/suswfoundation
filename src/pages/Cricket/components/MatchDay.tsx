import Ball from '../../../components/drawings/Ball';
import Wicket from '../../../components/drawings/Wicket';
import SectionHeading from '../../../components/ui/SectionHeading';
import type { SportEvent } from '../../../types';

/** The day in four steps. Above them one ball rolls the length of the ground with the scroll and takes the bails off. */
export default function MatchDay({ event }: { event: SportEvent }) {
  return (
    <section className="section section--white">
      <div className="wrap">
        <SectionHeading title="How a match day runs">A guide to the day. We confirm the details when we reply to your entry.</SectionHeading>
        <div className="delivery" data-motion="delivery">
          <div className="delivery__ground" aria-hidden="true"><Ball /><Wicket /></div>
          <ol>
            {event.order.map(({ title, text }, i) => <li key={title}><b aria-hidden="true">{i + 1}</b><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
