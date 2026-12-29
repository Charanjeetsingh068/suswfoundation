import { Link } from 'react-router-dom';
import type { SportEvent } from '../../types';

const statusText = { upcoming: 'Upcoming', ongoing: 'On now', completed: 'Completed' };

/** One line of the event programme: the date is the picture. */
export default function EventRow({ event, level: Heading = 'h3' }: { event: SportEvent; level?: 'h2' | 'h3' }) {
  return (
    <li className="event-row">
      <p className="event-row__date">
        <span className="event-row__day">{event.day}</span>
        <span>{event.month}</span>
      </p>
      <div className="event-row__body">
        <Heading className="event-row__name">
          <Link to={`/events/${event.slug}`}>{event.name}</Link>
        </Heading>
        <p>{event.summary}</p>
      </div>
      <p className="event-row__side">
        <span className={`status status--${event.status}`}>{statusText[event.status]}</span>
        {event.venue}
      </p>
    </li>
  );
}
