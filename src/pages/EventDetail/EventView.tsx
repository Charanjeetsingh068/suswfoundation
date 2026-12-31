import AskPanel from '../../components/ui/AskPanel';
import Button from '../../components/ui/Button';
import CtaBand from '../../components/ui/CtaBand';
import EventTicket from '../../components/ui/EventTicket';
import Faq from '../../components/ui/Faq';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { events } from '../../data/events';
import { site } from '../../data/site';
import { entryLink } from '../../data/entry';
import { useToday } from '../../hooks/useToday';
import type { SportEvent } from '../../types';
import { eventDay, eventFacts, eventState, openEvents } from '../../utils/events';
import BringList from './components/BringList';
import DaySteps from './components/DaySteps';
import EntryForm from './components/EntryForm';
import Results from './components/Results';

/** One event from first look to entry. Everything on it comes from its entry in data/events.ts. */
export default function EventView({ event }: { event: SportEvent }) {
  const { slug, sport, name, summary, isoDate, venue, order, questions, photos, enterLabel } = event;
  const today = useToday();
  const state = eventState(event, today);
  const over = state === 'completed';
  const others = openEvents(events, today).filter((other) => other.slug !== slug);

  return (
    <>
      <Seo
        title={name}
        description={`${summary} See how the day runs, what to bring and how to enter.`}
        // Search engines want a date for an event, so there is none to tell them until it is set.
        jsonLd={isoDate ? { '@type': 'SportsEvent', name, sport, startDate: isoDate, description: summary, location: { '@type': 'Place', name: venue, address: venue }, organizer: { '@type': 'Organization', name: site.name } } : undefined}
      />
      <PageHead photo={photos.banner} title={name} crumb={name} trail={[{ label: 'Events', to: '/events' }]} facts={eventFacts(event)}>
        <p>{summary}</p>
        {isoDate && <p><strong>{eventDay(isoDate)}</strong></p>}
        {state === 'ongoing' && <p className="ticket__live">On now</p>}
        {over ? <p><strong>This event is over.</strong></p> : <div className="actions"><Button look="cta" to={entryLink(event)}>Enter this event</Button></div>}
      </PageHead>
      <Results event={event} />
      {!over && <EntryForm event={event} />}
      <DaySteps steps={order} photo={photos.day} />
      {!over && <BringList event={event} />}
      <section className="section section--white">
        <div className="wrap split split--ask">
          <div>
            <SectionHeading title={over ? 'About this event' : 'Before you enter'} />
            <Faq items={questions} />
          </div>
          <AskPanel message={`Hello, I have a question about the ${name}.`} />
        </div>
      </section>
      {others.length > 0 && (
        <section className="section section--white">
          <div className="wrap">
            <SectionHeading title={others.length > 1 ? 'Our other events' : 'Our other event'} />
            <ul className="tickets">{others.map((other) => <EventTicket key={other.slug} event={other} />)}</ul>
          </div>
        </section>
      )}
      {over
        ? <CtaBand title="See what is next" text="New events are listed on one page." to="/events" label="See all events" art={sport === 'cricket' ? 'ball' : 'runner'} />
        : <CtaBand title="Ready to enter?" text="One short form, sent from your own WhatsApp or email." to={entryLink(event)} label={enterLabel} art={sport === 'cricket' ? 'ball' : 'runner'} />}
    </>
  );
}
