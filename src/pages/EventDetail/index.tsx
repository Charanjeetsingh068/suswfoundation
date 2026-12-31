import { useParams } from 'react-router-dom';
import { eventBySlug } from '../../data/events';
import NotFound from '../NotFound';
import EventView from './EventView';

export default function EventDetail() {
  const event = eventBySlug(useParams().slug);
  // The key starts the choices afresh when one event leads to another.
  return event ? <EventView key={event.slug} event={event} /> : <NotFound />;
}
