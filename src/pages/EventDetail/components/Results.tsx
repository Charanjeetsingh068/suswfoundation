import SectionHeading from '../../../components/ui/SectionHeading';
import { athleticsResults, cricketFixtures } from '../../../data/results';
import type { SportEvent } from '../../../types';
import AthleticsTable from '../../Athletics/components/AthleticsTable';
import FixturesTable from '../../Cricket/components/FixturesTable';

/** Shown once data/results.ts has rows for this event. */
export default function Results({ event: { slug, sport } }: { event: SportEvent }) {
  const times = athleticsResults.filter(({ eventSlug }) => eventSlug === slug);
  const matches = cricketFixtures.filter(({ eventSlug }) => eventSlug === slug);
  if (!times.length && !matches.length) return null;
  return (
    <section className="section section--white">
      <div className="wrap">
        <SectionHeading title={sport === 'cricket' ? 'Fixtures and results' : 'Results'} />
        {times.length > 0 && <AthleticsTable rows={times} />}
        {matches.length > 0 && <FixturesTable rows={matches} />}
      </div>
    </section>
  );
}
