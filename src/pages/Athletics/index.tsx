import ScaleBars from '../../components/drawings/ScaleBars';
import BeatTheGun from '../../components/play/BeatTheGun';
import RecordPace from '../../components/play/RecordPace';
import AskAndRead from '../../components/ui/AskAndRead';
import CtaBand from '../../components/ui/CtaBand';
import DayPlan from '../../components/ui/DayPlan';
import InfoRows from '../../components/ui/InfoRows';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventsBySport } from '../../data/events';
import { shadowsFilm } from '../../data/gallery';
import { photos } from '../../data/photos';
import { athleticsResults } from '../../data/results';
import { athleticsGuide, athleticsTerms } from '../../data/sports';
import { contactLink } from '../../data/topics';
import AgeGroups from './components/AgeGroups';
import AthleticsTable from './components/AthleticsTable';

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
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="How far is it?">The three events, all drawn to one scale, and what each one asks of you.</SectionHeading>
          <ScaleBars />
          <InfoRows items={athleticsGuide} across />
        </div>
      </section>
      {event && <AgeGroups event={event} />}
      {event && <DayPlan title="How a meet runs" event={event} photo={photos.laces} />}
      <section className="section section--deep">
        <div className="wrap">
          <SectionHeading title="Race the record">The world records, run in real time. Put your own time in lane three.</SectionHeading>
          <RecordPace />
        </div>
      </section>
      <section className="section section--deep">
        <div className="wrap split split--center">
          <SectionHeading title="Practise your start">Tap when it says go. Under 0.100 seconds counts as a false start.</SectionHeading>
          <BeatTheGun />
        </div>
      </section>
      {event && <AskAndRead questions={event.questions} readTitle="Reading a race result" terms={athleticsTerms} />}
      <CtaBand title="Find your lane" text="Pick your age group and your events." to={contactLink('athletics')} label="Register as an athlete" />
    </>
  );
}
