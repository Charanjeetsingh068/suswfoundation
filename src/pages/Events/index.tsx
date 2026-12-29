import { useState } from 'react';
import EventRow from '../../components/ui/EventRow';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { events } from '../../data/events';
import type { EventStatus, Sport } from '../../types';
import FilterGroup from './components/FilterGroup';

const sports = [['all', 'Both sports'], ['athletics', 'Athletics'], ['cricket', 'Cricket']] as [Sport | 'all', string][];
const statuses = [['all', 'Any time'], ['upcoming', 'Upcoming'], ['ongoing', 'On now'], ['completed', 'Completed']] as [EventStatus | 'all', string][];

export default function Events() {
  const [sport, setSport] = useState<Sport | 'all'>('all');
  const [status, setStatus] = useState<EventStatus | 'all'>('all');
  const shown = events.filter((event) => (sport === 'all' || event.sport === sport) && (status === 'all' || event.status === status));
  const words = [status === 'all' ? '' : status, sport === 'all' ? '' : sport, 'events'].filter(Boolean).join(' ');

  return (
    <>
      <Seo />
      <PageHead art="dates" title="Upcoming sports events" crumb="Events" />
      <section className="section section--white">
        <div className="wrap">
          <div className="filters">
            <FilterGroup label="Sport" options={sports} value={sport} onChange={setSport} />
            <FilterGroup label="When" options={statuses} value={status} onChange={setStatus} />
          </div>
          <div aria-live="polite">
            {shown.length ? (
              <ol className="event-list" data-motion="start">{shown.map((event) => <EventRow key={event.slug} event={event} level="h2" />)}</ol>
            ) : (
              <p className="empty">No {words} yet.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
