import ScaleBars from '../../components/drawings/ScaleBars';
import BeatTheGun from '../../components/play/BeatTheGun';
import RecordPace from '../../components/play/RecordPace';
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
import { athleticsGuide } from '../../data/sports';
import { contactLink } from '../../data/topics';
import AgeGroups from './components/AgeGroups';

export default function Athletics() {
  const meets = eventsBySport('athletics');
  const [event] = meets;
  return (
    <>
      <Seo />
      <PageHead
        photo={photos.runner}
        title="Athletics in Ambala"
        crumb="Athletics"
        facts={[['3 events', '100 m, 200 m, long jump'], ['Under 12 to 20', 'five age groups'], ['Boys and girls', 'separate events'], ['Open Ground', 'Ambala']]}
      >
        <p>Three events, five age groups, boys and girls. No team needed: you enter for yourself.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="How far is it?">The three events, all drawn to one scale.</SectionHeading>
          <ScaleBars />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <SectionHeading title="The events explained">What each one asks of you, and how it is judged.</SectionHeading>
          <InfoRows items={athleticsGuide} />
        </div>
      </section>
      {event && <AgeGroups event={event} />}
      {event && (
        <section className="section section--navy">
          <div className="wrap">
            <SectionHeading title="How a meet runs">A guide to the day. We confirm the details when we reply to your entry.</SectionHeading>
            <RunOrder steps={event.order} label="How a meet runs" />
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

      <section className="section section--deep">
        <div className="wrap">
          <SectionHeading title="Race the record">The world records, run in real time. Put your own time in lane three.</SectionHeading>
          <RecordPace />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Athletics meets" />
          <ol className="tickets" data-motion="start">{meets.map((meet) => <EventRow key={meet.slug} event={meet} />)}</ol>
        </div>
      </section>
      {event && (
        <section className="section section--white">
          <div className="wrap split">
            <SectionHeading title="Before you enter" />
            <Faq items={event.questions} />
          </div>
        </section>
      )}
      <section className="section section--mown">
        <div className="wrap split split--center">
          <SectionHeading title="Practise your start">Tap when it says go. Under 0.100 seconds counts as a false start.</SectionHeading>
          <BeatTheGun />
        </div>
      </section>
      <CtaBand title="Find your lane" text="Pick your age group and your events." to={contactLink('athletics')} label="Register as an athlete" />
    </>
  );
}
