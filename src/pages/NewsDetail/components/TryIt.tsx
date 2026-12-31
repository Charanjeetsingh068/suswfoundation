import Picture from '../../../components/media/Picture';
import Button from '../../../components/ui/Button';
import { eventsBySport } from '../../../data/events';
import { serviceBySlug } from '../../../data/services';
import type { NewsItem } from '../../../types';

/** From reading to doing: the event of the same sport, or what the foundation does. */
export default function TryIt({ category }: { category: NewsItem['category'] }) {
  const event = category === 'Foundation' ? undefined : eventsBySport(category === 'Athletics' ? 'athletics' : 'cricket')[0];
  const help = serviceBySlug('player-support');
  const { title, text, to, label, photo } = event
    ? { title: event.name, text: event.summary, to: `/events/${event.slug}`, label: 'See the event', photo: event.photos.ticket }
    : { title: help.title, text: help.short, to: '/services', label: 'See our services', photo: help.photo };
  return (
    <aside className="try-it" aria-labelledby="try-it-title">
      <div className="try-it__photo"><Picture photo={photo} plain sizes="(min-width: 1024px) 24vw, 100vw" /></div>
      <h2 id="try-it-title">{event ? 'Try it yourself' : 'How we help'}</h2>
      <p><b>{title}</b></p>
      <p>{text}</p>
      <Button to={to}>{label}</Button>
    </aside>
  );
}
