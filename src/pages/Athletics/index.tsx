import ScaleBars from '../../components/drawings/ScaleBars';
import BeatTheGun from '../../components/play/BeatTheGun';
import CtaBand from '../../components/ui/CtaBand';
import EventRow from '../../components/ui/EventRow';
import Faq from '../../components/ui/Faq';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventsBySport } from '../../data/events';
import AgeGroups from './components/AgeGroups';

export default function Athletics() {
  const meets = eventsBySport('athletics');
  const [event] = meets;
  return (
    <>
      <Seo />
      <PageHead art="runner" title="Athletics in Ambala" crumb="Athletics">
        <p>Three events, five age groups, boys and girls. No team needed: you enter for yourself.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="How far is it?">The three events, all drawn to one scale.</SectionHeading>
          <ScaleBars />
        </div>
      </section>
      {event && <AgeGroups event={event} />}
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Athletics meets" />
          <ol className="event-list" data-motion="start">{meets.map((meet) => <EventRow key={meet.slug} event={meet} />)}</ol>
        </div>
      </section>
      {event && (
        <section className="section">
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
      <CtaBand title="Find your lane" text="Pick your age group and your events." to="/register?as=athlete" label="Register as an athlete" />
    </>
  );
}
