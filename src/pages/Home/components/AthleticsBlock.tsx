import { Link } from 'react-router-dom';
import Runner from '../../../components/drawings/Runner';
import ScaleBars from '../../../components/drawings/ScaleBars';
import SectionHeading from '../../../components/ui/SectionHeading';

export default function AthleticsBlock() {
  return (
    <section className="duo">
      <div className="duo__art duo__art--track"><div data-drift="12"><Runner who="woman" echoes={3} /></div></div>
      <div className="duo__text">
        <SectionHeading title="Two sprints and a jump">
          Boys and girls, Under 12 to Under 20. Here is how far each event is, all drawn to one scale.
        </SectionHeading>
        <ScaleBars />
        <p><Link className="text-link" to="/athletics">Age groups and athletics details</Link></p>
      </div>
    </section>
  );
}
