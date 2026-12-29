import Runner from '../../../components/drawings/Runner';
import SectionHeading from '../../../components/ui/SectionHeading';
import type { SportEvent } from '../../../types';

/** Five lanes, one for each age group, with the starts staggered as on a bend. */
export default function AgeGroups({ event }: { event: SportEvent }) {
  return (
    <section className="section section--kesari">
      <div className="wrap">
        <SectionHeading title="Pick your age group">
          Every group has all {event.disciplines.length} events for boys and for girls. You run against your own age. Close to the limit? Ask us for the cut-off date.
        </SectionHeading>
      </div>
      <ul className="age-lanes" data-motion="lanes">
        {event.ageGroups.map((group, i) => (
          <li key={group}>
            <p><span>Under</span> <b>{group.replace('Under ', '')}</b></p>
            <Runner who={i % 2 ? 'man' : 'woman'} echoes={1} />
          </li>
        ))}
      </ul>
    </section>
  );
}
