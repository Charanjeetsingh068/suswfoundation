import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { events } from '../../data/events';
import { photos } from '../../data/photos';
import AskNext from './components/AskNext';
import EventList from './components/EventList';

export default function Events() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.frontFoot} title="Upcoming sports events" crumb="Events">
        <p>Athletics meets and cricket tournaments on the Open Ground, Ambala.</p>
      </PageHead>
      <EventList events={events} />
      <AskNext events={events} />
      <CtaBand title="Pick your sport" text="Run, jump or bring a team. One short message is enough." to="/register" label="Register now" />
    </>
  );
}
