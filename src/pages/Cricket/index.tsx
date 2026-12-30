import PitchPlan from '../../components/drawings/PitchPlan';
import BowlLength from '../../components/play/BowlLength';
import CoinToss from '../../components/play/CoinToss';
import CheckList from '../../components/ui/CheckList';
import CtaBand from '../../components/ui/CtaBand';
import EventRow from '../../components/ui/EventRow';
import Faq from '../../components/ui/Faq';
import InfoRows from '../../components/ui/InfoRows';
import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventsBySport } from '../../data/events';
import { photos } from '../../data/photos';
import { cricketGuide } from '../../data/sports';
import { contactLink } from '../../data/topics';

export default function Cricket() {
  const tournaments = eventsBySport('cricket');
  const [event] = tournaments;
  return (
    <>
      <Seo />
      <PageHead
        photo={photos.match}
        title="Cricket tournaments in Ambala"
        crumb="Cricket"
        facts={[['Team entry', 'one form, by the captain'], ['11 a side', 'plus your reserves'], ['Local teams', 'villages, schools, clubs'], ['Open Ground', 'Ambala']]}
      >
        <p>One entry per team. The captain fills in the form for everyone.</p>
      </PageHead>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="Twenty-two yards">The strip from above, and where each ball lands on it.</SectionHeading>
          <PitchPlan />
          <BowlLength />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Tournaments" />
          <ol className="tickets" data-motion="start">{tournaments.map((item) => <EventRow key={item.slug} event={item} />)}</ol>
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="The game in short">New to cricket, or bringing someone who is? Start here.</SectionHeading>
          <InfoRows items={cricketGuide} />
        </div>
      </section>
      {event && (
        <section className="section section--navy">
          <div className="wrap">
            <SectionHeading title="How a match day runs">A guide to the day. We confirm the details when we reply to your entry.</SectionHeading>
            <RunOrder steps={event.order} label="How a match day runs" />
          </div>
        </section>
      )}
      {event && (
        <section className="section section--mown">
          <div className="wrap split">
            <SectionHeading title="What to bring" />
            <CheckList items={event.bring} />
          </div>
        </section>
      )}
      {event && (
        <section className="section">
          <div className="wrap split">
            <SectionHeading title="Before you enter">Three things captains ask us most.</SectionHeading>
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
      <CtaBand title="Bring your eleven" text="You need your team name, your village or city and a mobile number." to={contactLink('cricket')} label="Enter a cricket team" art="ball" />
    </>
  );
}
