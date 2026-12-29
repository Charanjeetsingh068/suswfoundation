import { useParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import CheckList from '../../components/ui/CheckList';
import Facts from '../../components/ui/Facts';
import Faq from '../../components/ui/Faq';
import InfoRows from '../../components/ui/InfoRows';
import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventBySlug } from '../../data/events';
import { site } from '../../data/site';
import { athleticsGuide, cricketGuide } from '../../data/sports';
import { contactLink } from '../../data/topics';
import NotFound from '../NotFound';

export default function EventDetail() {
  const event = eventBySlug(useParams().slug);
  if (!event) return <NotFound />;

  const isCricket = event.sport === 'cricket';
  const registerTo = contactLink(event.sport);
  const rows: [string, string][] = [
    ['Sport', event.sport === 'athletics' ? 'Athletics' : 'Cricket'],
    ['Venue', event.venue],
    ['Enter as', event.enterAs],
  ];
  if (event.disciplines.length) rows.push(['Events', event.disciplines.join(', ')]);
  if (event.ageGroups.length) rows.push(['Age groups', `${event.ageGroups[0]} to ${event.ageGroups.at(-1)}`], ['Open to', event.categories.join(' and ')]);
  if (event.sport === 'cricket') rows.push(['Open to', 'Local teams']);

  const jsonLd = event.isoDate
    ? { '@type': 'SportsEvent', name: event.name, startDate: event.isoDate, sport: event.sport, location: { '@type': 'Place', name: event.venue, address: `${site.address.city}, ${site.address.state}` }, organizer: { '@type': 'SportsOrganization', name: site.name } }
    : undefined;

  return (
    <>
      <Seo title={event.name} description={`${event.summary} ${event.venue}. See how the day runs, what to bring and how to register.`} jsonLd={jsonLd} />
      <PageHead art={event.sport === 'cricket' ? 'cricket' : 'runner'} title={event.name} crumb={event.name} trail={[{ label: 'Events', to: '/events' }]}>
        <p>{event.summary}</p>
      </PageHead>
      <section className="section section--deep section--crowd">
        <div className="wrap">
          <div className="heading-row">
            <SectionHeading title="At a glance">For the date and reporting time, ask us on WhatsApp.</SectionHeading>
            {event.status !== 'completed' && <span className="only-wide"><Button look="cta" to={registerTo}>Register for this event</Button></span>}
          </div>
          <Facts rows={rows} look="board" />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <SectionHeading title={isCricket ? 'The game in short' : 'The events explained'} />
          <InfoRows items={isCricket ? cricketGuide : athleticsGuide} />
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="How the day runs">A guide. We confirm the details when we reply to your entry.</SectionHeading>
          <RunOrder steps={event.order} label="How the day runs" />
        </div>
      </section>
      <section className="section section--mown">
        <div className="wrap split">
          <SectionHeading title="What to bring" />
          <CheckList items={event.bring} />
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
