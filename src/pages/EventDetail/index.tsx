import { useParams } from 'react-router-dom';
import PrizeSteps from '../../components/drawings/PrizeSteps';
import Button from '../../components/ui/Button';
import Facts from '../../components/ui/Facts';
import Faq from '../../components/ui/Faq';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventBySlug } from '../../data/events';
import { site } from '../../data/site';
import { orTba, rupees } from '../../utils/format';
import NotFound from '../NotFound';

export default function EventDetail() {
  const event = eventBySlug(useParams().slug);
  if (!event) return <NotFound />;

  const registerTo = `/register?as=${event.sport === 'athletics' ? 'athlete' : 'team'}`;
  const rows: [string, string][] = [
    ['Date', `${event.day} ${event.month}`],
    ['Venue', event.venue],
    ['Reporting time', orTba(event.reportingTime)],
    ['Entry fee', event.entryFee === null ? 'TBA' : event.entryFee === 0 ? 'Free' : rupees(event.entryFee)],
    ['Last date to enter', orTba(event.lastDate)],
  ];
  if (event.disciplines.length) rows.push(['Events', event.disciplines.join(', ')]);
  if (event.ageGroups.length) rows.push(['Age groups', `${event.ageGroups.join(', ')}. ${event.categories.join(' and ')}`]);
  if (event.teams) rows.push(['Teams', String(event.teams)], ['Format', orTba(event.format)]);

  const jsonLd = event.isoDate
    ? { '@type': 'SportsEvent', name: event.name, startDate: event.isoDate, sport: event.sport, location: { '@type': 'Place', name: event.venue, address: `${site.address.city}, ${site.address.state}` }, organizer: { '@type': 'SportsOrganization', name: site.name } }
    : undefined;

  return (
    <>
      <Seo title={event.name} description={`${event.summary} ${event.day} ${event.month}, ${event.venue}. See details and how to register.`} jsonLd={jsonLd} />
      <PageHead art={event.sport === 'cricket' ? 'cricket' : 'runner'} title={event.name} crumb={event.name} trail={[{ label: 'Events', to: '/events' }]}>
        <p>{event.summary}</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap split">
          <div>
            <SectionHeading title="Match-day facts">TBA means we have not fixed it yet.</SectionHeading>
            {event.status !== 'completed' && <span className="only-wide"><Button look="cta" to={registerTo}>Register for this event</Button></span>}
          </div>
          <Facts rows={rows} />
        </div>
      </section>
      {event.prizes.length > 0 && (
        <section className="section">
          <div className="wrap split">
            <SectionHeading title="Prize money" />
            <PrizeSteps prizes={event.prizes} />
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap split">
          <SectionHeading title="Rules and documents" />
          {event.rules.length || event.documents.length ? (
            <ul className="plain-list" data-motion="start">{[...event.rules, ...event.documents].map((item) => <li key={item}>{item}</li>)}</ul>
          ) : (
            <p>The rules and the list of documents to bring will be published here.</p>
          )}
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="Questions" />
          <Faq items={event.questions} />
        </div>
      </section>
      {event.status !== 'completed' && (
        <div className="register-bar"><Button look="cta" to={registerTo}>Register for this event</Button></div>
      )}
    </>
  );
}
