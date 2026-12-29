import { Link } from 'react-router-dom';
import PrizeSteps from '../../../components/drawings/PrizeSteps';
import TeamPlaces from '../../../components/drawings/TeamPlaces';
import SectionHeading from '../../../components/ui/SectionHeading';
import { eventsBySport } from '../../../data/events';

export default function CricketBlock() {
  const [event] = eventsBySport('cricket');
  if (!event?.teams) return null;
  return (
    <section className="duo duo--flip">
      <div className="duo__art duo__art--podium"><PrizeSteps prizes={event.prizes} /></div>
      <div className="duo__text">
        <SectionHeading title={`${event.teams} teams, one trophy`}>
          Our 1st Cricket Tournament is on {event.day} {event.month} at the {event.venue}.
        </SectionHeading>
        <TeamPlaces count={event.teams} />
        <p><Link className="text-link" to="/cricket">Cricket tournament details</Link></p>
      </div>
    </section>
  );
}
