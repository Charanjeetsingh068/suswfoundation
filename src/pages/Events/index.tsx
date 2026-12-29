import { useState } from 'react';
import Button from '../../components/ui/Button';
import CtaBand from '../../components/ui/CtaBand';
import EventRow from '../../components/ui/EventRow';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { events } from '../../data/events';
import { site } from '../../data/site';
import { messageFor, whatsappLink } from '../../utils/whatsapp';
import type { EventStatus, Sport } from '../../types';
import FilterGroup from './components/FilterGroup';

const sports = [['all', 'Both sports'], ['athletics', 'Athletics'], ['cricket', 'Cricket']] as [Sport | 'all', string][];
const statuses = [['all', 'Any time'], ['upcoming', 'Upcoming'], ['ongoing', 'On now'], ['completed', 'Completed']] as [EventStatus | 'all', string][];

export default function Events() {
  const [sport, setSport] = useState<Sport | 'all'>('all');
  const [status, setStatus] = useState<EventStatus | 'all'>('all');
  const shown = events.filter((event) => (sport === 'all' || event.sport === sport) && (status === 'all' || event.status === status));
  const ask = whatsappLink(site.whatsapp, messageFor('/events'));
  const words = [status === 'all' ? '' : status, sport === 'all' ? '' : sport, 'events'].filter(Boolean).join(' ');

  return (
    <>
      <Seo />
      <PageHead art="track" title="Upcoming sports events" crumb="Events">
        <p>Athletics meets and cricket tournaments in Ambala. Open an event to see who can enter, how the day runs and what to bring.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <div className="filters">
            <FilterGroup label="Sport" options={sports} value={sport} onChange={setSport} />
            <FilterGroup label="When" options={statuses} value={status} onChange={setStatus} />
          </div>
          <div aria-live="polite">
            {shown.length ? (
              <ol className="tickets tickets--large" data-motion="start">{shown.map((event) => <EventRow key={event.slug} event={event} level="h2" />)}</ol>
            ) : (
              <p className="empty">No {words} yet.</p>
            )}
          </div>
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap split">
          <SectionHeading title="When is the next one?">We tell players and captains directly.</SectionHeading>
          <div className="give">
            <p className="notice">Send us a WhatsApp message with your sport and your village or city. We reply with the date, the ground and the reporting time.</p>
            <div className="actions">
              {ask && <Button look="line-light" href={ask}>Ask on WhatsApp</Button>}
              <Button look="line-light" to="/results">See results</Button>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Pick your sport" text="Run, jump or bring a team. One short message is enough." to="/register" label="Register now" />
    </>
  );
}
