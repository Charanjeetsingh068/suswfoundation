import ScaleBars from '../../components/drawings/ScaleBars';
import RecordPace from '../../components/play/RecordPace';
import AskAndRead from '../../components/ui/AskAndRead';
import CheckList from '../../components/ui/CheckList';
import CtaBand from '../../components/ui/CtaBand';
import Duo from '../../components/ui/Duo';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { bringLines, eventsBySport } from '../../data/events';
import { shadowsFilm } from '../../data/gallery';
import { photos } from '../../data/photos';
import { athleticsResults } from '../../data/results';
import { athleticsTerms } from '../../data/sports';
import { sportEntryLink } from '../../data/entry';
import AgeGroups from './components/AgeGroups';
import AthleticsTable from './components/AthleticsTable';
import MeetDay from './components/MeetDay';
import StartDrill from './components/StartDrill';
import ThreeEvents from './components/ThreeEvents';

export default function Athletics() {
  const [event] = eventsBySport('athletics');
  return (
    <>
      <Seo />
      <PageHead
        film={shadowsFilm}
        title="Athletics in Ambala"
        crumb="Athletics"
        facts={[['3 events', '100 m, 200 m, long jump'], ['Under 12 to 20', 'five age groups'], ['Boys and girls', 'separate events'], ['Open Ground', 'Ambala']]}
      >
        <p>No team needed: you enter for yourself.</p>
      </PageHead>
      {athleticsResults.length > 0 && <section className="section section--white"><div className="wrap"><SectionHeading title="Results" /><AthleticsTable rows={athleticsResults} /></div></section>}
      <ThreeEvents />
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="How far is it?">The three events, all drawn to one scale.</SectionHeading>
          <ScaleBars />
        </div>
      </section>
      {event && <AgeGroups event={event} />}
      {event && <MeetDay event={event} />}
      {event && (
        <Duo photo={photos.packedBag}>
          <SectionHeading title="What to bring" />
          <CheckList items={bringLines(event)} />
        </Duo>
      )}
      {event && <AskAndRead questions={event.questions} readTitle="Reading a race result" terms={athleticsTerms} />}
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Race the record">Slide to your own time and see how far behind the record you are.</SectionHeading>
          <RecordPace />
        </div>
      </section>
      <StartDrill />
      <CtaBand title="Find your lane" text="Pick your age group and your events." to={sportEntryLink('athletics')} label="Register as an athlete" />
    </>
  );
}
