import PitchPlan from '../../components/drawings/PitchPlan';
import BowlLength from '../../components/play/BowlLength';
import CoinToss from '../../components/play/CoinToss';
import AskAndRead from '../../components/ui/AskAndRead';
import CtaBand from '../../components/ui/CtaBand';
import DayPlan from '../../components/ui/DayPlan';
import InfoRows from '../../components/ui/InfoRows';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventsBySport } from '../../data/events';
import { photos } from '../../data/photos';
import { cricketFixtures } from '../../data/results';
import { cricketGuide, cricketTerms } from '../../data/sports';
import { contactLink } from '../../data/topics';
import FixturesTable from './components/FixturesTable';

export default function Cricket() {
  const [event] = eventsBySport('cricket');
  return (
    <>
      <Seo />
      <PageHead
        photo={photos.bowlerRunning}
        title="Cricket tournaments in Ambala"
        crumb="Cricket"
        facts={[['Team entry', 'one form, by the captain'], ['11 a side', 'plus your reserves'], ['Local teams', 'villages, schools, clubs'], ['Open Ground', 'Ambala']]}
      >
        <p>One entry per team. The captain fills in the form for everyone.</p>
      </PageHead>
      {cricketFixtures.length > 0 && <section className="section section--white"><div className="wrap"><SectionHeading title="Fixtures and results" /><FixturesTable rows={cricketFixtures} /></div></section>}
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="The game in short">New to cricket, or bringing someone who is? Start here.</SectionHeading>
          <InfoRows items={cricketGuide} across />
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="Twenty-two yards">The strip from above, and where each ball lands on it.</SectionHeading>
          <PitchPlan />
          <BowlLength />
        </div>
      </section>
      {event && <DayPlan title="How a match day runs" event={event} photo={photos.keeper} />}
      <section className="section section--mown">
        <div className="wrap split split--center">
          <SectionHeading title="Call it in the air">No coin at practice? Two captains, one phone.</SectionHeading>
          <CoinToss />
        </div>
      </section>
      {event && <AskAndRead questions={event.questions} readTitle="Reading a scorecard" terms={cricketTerms} />}
      <CtaBand title="Bring your eleven" text="You need your team name, your village or city and a mobile number." to={contactLink('cricket')} label="Enter a cricket team" art="ball" />
    </>
  );
}
