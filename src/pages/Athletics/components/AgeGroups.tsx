import SectionHeading from '../../../components/ui/SectionHeading';
import type { SportEvent } from '../../../types';

export default function AgeGroups({ event }: { event: SportEvent }) {
  return (
    <section className="section section--mown">
      <div className="wrap">
        <SectionHeading title="Pick your age group">
          Every group has all {event.disciplines.length} events for boys and for girls. The age cut-off date will be announced.
        </SectionHeading>
        <ul className="age-lanes" data-motion="start">
          {event.ageGroups.map((group) => (
            <li key={group}>
              <span>Under</span> <b>{group.replace('Under ', '')}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
