import Runner from '../../../components/drawings/Runner';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import type { SportEvent } from '../../../types';

/** A girl on the start line, and beside her five lanes, one for each age group, the starts staggered as on a bend. */
export default function AgeGroups({ event }: { event: SportEvent }) {
  return (
    <section className="ages section--kesari">
      <div className="ages__photo" data-motion="settle"><Picture photo={photos.girlOnLine} sizes="(min-width: 1024px) 68vw, 110vw" tall={{ when: '(min-width: 1024px)', sizes: '46vw' }} /></div>
      <div className="ages__main">
        <SectionHeading title="Pick your age group">
          Every group has all {event.disciplines.length} events for boys and for girls. You run against your own age. Close to the limit? Ask us for the cut-off date.
        </SectionHeading>
        <ul className="age-lanes" aria-label="Age groups" data-motion="lanes">
          {event.ageGroups.map((group, i) => (
            <li key={group}>
              <p><span>Under</span> <b>{group.replace('Under ', '')}</b></p>
              <Runner who={i % 2 ? 'man' : 'woman'} echoes={1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
