import BowlLength from '../../components/play/BowlLength';
import CoinToss from '../../components/play/CoinToss';
import FieldMap from '../../components/play/FieldMap';
import AskAndRead from '../../components/ui/AskAndRead';
import CheckList from '../../components/ui/CheckList';
import CtaBand from '../../components/ui/CtaBand';
import Duo from '../../components/ui/Duo';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { bringLines, eventsBySport } from '../../data/events';
import { maidanFilm } from '../../data/gallery';
import { photos } from '../../data/photos';
import { cricketFixtures } from '../../data/results';
import { cricketTerms } from '../../data/sports';
import { sportEntryLink } from '../../data/entry';
import EnterTeam from './components/EnterTeam';
import FixturesTable from './components/FixturesTable';
import MatchDay from './components/MatchDay';
import OneOver from './components/OneOver';

export default function Cricket() {
  const [event] = eventsBySport('cricket');
  return (
    <>
      <Seo />
      <PageHead
        film={maidanFilm}
        title="Cricket tournaments in Ambala"
        crumb="Cricket"
        facts={[['Team entry', 'one form, by the captain'], ['11 a side', 'plus your reserves'], ['Local teams', 'villages, schools, clubs'], ['Open Ground', 'Ambala']]}
      >
        <p>One entry per team. The captain fills in the form for everyone.</p>
      </PageHead>
      {cricketFixtures.length > 0 && <section className="section section--white"><div className="wrap"><SectionHeading title="Fixtures and results" /><FixturesTable rows={cricketFixtures} /></div></section>}
      <EnterTeam />
      <OneOver />
      {event && <MatchDay event={event} />}
      {event && (
        <Duo photo={photos.kitLaidOut} flip>
          <SectionHeading title="What to bring" />
          <CheckList items={bringLines(event)} />
        </Duo>
      )}
      {event && <AskAndRead questions={event.questions} readTitle="Reading a scorecard" terms={cricketTerms} />}
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Where eleven stand">Eleven places on the ground, and the ball each one is there for.</SectionHeading>
          <FieldMap />
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="Twenty-two yards">That is all a batter has. Choose where the ball pitches and how fast it comes.</SectionHeading>
          <BowlLength />
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Call it in the air">No coin at practice? Two captains, one phone.</SectionHeading>
          <CoinToss />
        </div>
      </section>
      <CtaBand title="Bring your eleven" text="You need your team name, your village or city and a mobile number." to={sportEntryLink('cricket')} label="Enter a cricket team" art="ball" />
    </>
  );
}
