import { useState } from 'react';
import { Link } from 'react-router-dom';
import EventTicket from '../../../components/ui/EventTicket';
import SectionHeading from '../../../components/ui/SectionHeading';
import { useToday } from '../../../hooks/useToday';
import type { Sport, SportEvent } from '../../../types';
import { eventState, openEvents } from '../../../utils/events';

const names: Record<Sport, string> = { athletics: 'Athletics', cricket: 'Cricket' };

/** Every open event as a ticket, and the finished ones by name. A filter only once there is something to filter. */
export default function EventList({ events }: { events: SportEvent[] }) {
  const today = useToday();
  const [chosen, setChosen] = useState<Sport | null>(null);
  const open = openEvents(events, today);
  const over = events.filter((event) => eventState(event, today) === 'completed');
  const sports = [...new Set(open.map(({ sport }) => sport))];
  const count = (sport: Sport | null) => open.filter((event) => !sport || event.sport === sport).length;

  return (
    <section className="section section--white" id="list">
      <div className="wrap">
        <SectionHeading title="Our events">{open.length ? 'Open one to see the day from start to finish and to enter.' : undefined}</SectionHeading>
        {open.length > 2 && sports.length > 1 && (
          <div className="filter" role="group" aria-label="Show events by sport">
            {[null, ...sports].map((sport) => (
              <button key={sport ?? 'all'} type="button" aria-pressed={chosen === sport} onClick={() => setChosen(sport)}>{sport ? names[sport] : 'All'} {count(sport)}</button>
            ))}
          </div>
        )}
        {open.length > 0
          ? <ul className="tickets" aria-label="Our events">{open.filter(({ sport }) => !chosen || !sports.includes(chosen) || sport === chosen).map((event) => <EventTicket key={event.slug} event={event} />)}</ul>
          : <p className="tickets__none">No event is open right now. Ask us below and we tell you when the next one is.</p>}
        {over.length > 0 && (
          <div className="tickets__over">
            <h3>Finished</h3>
            <ul aria-label="Finished events">{over.map(({ slug, name }) => <li key={slug}><Link className="text-link" to={`/events/${slug}`}>{name}</Link></li>)}</ul>
          </div>
        )}
      </div>
    </section>
  );
}
