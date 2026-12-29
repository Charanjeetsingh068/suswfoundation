import PitchPlan from '../../components/drawings/PitchPlan';
import PrizeSteps from '../../components/drawings/PrizeSteps';
import TeamPlaces from '../../components/drawings/TeamPlaces';
import CoinToss from '../../components/play/CoinToss';
import CtaBand from '../../components/ui/CtaBand';
import EventRow from '../../components/ui/EventRow';
import Faq from '../../components/ui/Faq';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventsBySport } from '../../data/events';

export default function Cricket() {
  const tournaments = eventsBySport('cricket');
  const [event] = tournaments;
  return (
    <>
      <Seo />
      <PageHead art="cricket" title="Cricket tournaments in Ambala" crumb="Cricket">
        <p>One entry per team. The captain fills in the form for everyone.</p>
      </PageHead>
      <section className="section section--navy">
        <div className="wrap"><PitchPlan /></div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Tournaments" />
          <ol className="event-list" data-motion="start">{tournaments.map((item) => <EventRow key={item.slug} event={item} />)}</ol>
        </div>
      </section>
      {event?.teams && (
        <section className="section section--white">
          <div className="wrap split split--wide-left">
            <div>
              <SectionHeading title={`${event.teams} team places`} />
              <TeamPlaces count={event.teams} />
            </div>
            <PrizeSteps prizes={event.prizes} />
          </div>
        </section>
      )}
      {event && (
        <section className="section">
          <div className="wrap split">
            <SectionHeading title="Before you enter">Overs, ball and squad size will be announced.</SectionHeading>
            <Faq items={event.questions} />
          </div>
        </section>
      )}
      <section className="section section--mown">
        <div className="wrap split split--center">
          <SectionHeading title="Call it in the air">No coin at practice? Two captains, one phone.</SectionHeading>
          <CoinToss />
        </div>
      </section>
      <CtaBand title="Bring your eleven" text="You need your team name, a mobile number and the players' names." to="/register?as=team" label="Enter a cricket team" />
    </>
  );
}
