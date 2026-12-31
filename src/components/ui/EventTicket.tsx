import { CalendarDays, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { entryLink } from '../../data/entry';
import { useToday } from '../../hooks/useToday';
import type { SportEvent } from '../../types';
import { eventDay, eventState, whoCanEnter } from '../../utils/events';
import Ball from '../drawings/Ball';
import Runner from '../drawings/Runner';
import Picture from '../media/Picture';
import Button from './Button';

/** An event as an entry ticket: a photograph, the facts, and a stub to tear off that leads to its page and the form. */
export default function EventTicket({ event }: { event: SportEvent }) {
  const { slug, sport, name, summary, isoDate, venue, enterLabel, photos } = event;
  const live = eventState(event, useToday()) === 'ongoing';
  return (
    <li className="ticket" data-motion="tear">
      <div className="ticket__photo"><Picture photo={photos.ticket} sizes="(min-width: 1024px) 40vw, 110vw" /></div>
      <div className="ticket__main">
        {live && <p className="ticket__live">On now</p>}
        <h3>{name}</h3>
        <p>{summary}</p>
        <ul>
          <li><CalendarDays aria-hidden="true" /><span>{isoDate ? eventDay(isoDate) : 'We send you the date on WhatsApp'}</span></li>
          <li><MapPin aria-hidden="true" /><span>{venue}</span></li>
          <li><Users aria-hidden="true" /><span>{whoCanEnter(event)}</span></li>
        </ul>
      </div>
      <div className="ticket__stub">
        <div className="ticket__art" aria-hidden="true">{sport === 'cricket' ? <Ball /> : <Runner who="woman" />}</div>
        <Button to={`/events/${slug}`}>See the event<span className="visually-hidden">: {name}</span></Button>
        <Link className="text-link" to={entryLink(event)}>{enterLabel}</Link>
      </div>
    </li>
  );
}
