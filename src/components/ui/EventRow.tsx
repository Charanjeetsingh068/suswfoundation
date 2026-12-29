import { Link } from 'react-router-dom';
import type { SportEvent } from '../../types';
import Ball from '../drawings/Ball';
import Runner from '../drawings/Runner';

const statusText = { upcoming: 'Upcoming', ongoing: 'On now', completed: 'Completed' };

/** An event as a ground ticket: the stub carries the sport. */
export default function EventRow({ event, level: Heading = 'h3' }: { event: SportEvent; level?: 'h2' | 'h3' }) {
  return (
    <li className={`ticket ticket--${event.sport}`}>
      <div className="ticket__stub">
        <p className="ticket__sport">{event.sport}</p>
        <div className="ticket__art">{event.sport === 'cricket' ? <Ball /> : <Runner who="man" />}</div>
      </div>
      <div className="ticket__body">
        <Heading className="ticket__name">
          <Link to={`/events/${event.slug}`}>{event.name}</Link>
        </Heading>
        <p>{event.summary}</p>
        <p className="ticket__side"><span className={`status status--${event.status}`}>{statusText[event.status]}</span> {event.venue}</p>
      </div>
    </li>
  );
}
