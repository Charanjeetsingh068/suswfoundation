import Scoreboard from '../../components/drawings/Scoreboard';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventBySlug, eventsBySport } from '../../data/events';
import { athleticsResults, cricketFixtures } from '../../data/results';
import AthleticsTable from './components/AthleticsTable';
import FixturesTable from './components/FixturesTable';

const unique = (slugs: string[]) => [...new Set(slugs)];

export default function Results() {
  const [meet] = eventsBySport('athletics');
  const [tournament] = eventsBySport('cricket');
  return (
    <>
      <Seo />
      <PageHead art="watch" title="Fixtures and results" crumb="Results" />
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="Athletics" />
          <div>
            {athleticsResults.length ? (
              unique(athleticsResults.map((row) => row.eventSlug)).map((slug) => (
                <div key={slug}>
                  <h3>{eventBySlug(slug)?.name}</h3>
                  <AthleticsTable rows={athleticsResults.filter((row) => row.eventSlug === slug)} />
                </div>
              ))
            ) : (
              <Scoreboard title={`${meet.day} ${meet.month}`} rows={meet.disciplines} note={`Times and distances go up here after ${meet.day} ${meet.month}.`} />
            )}
          </div>
        </div>
      </section>
      <section className="section section--mown">
        <div className="wrap split">
          <SectionHeading title="Cricket" />
          <div>
            {cricketFixtures.length ? (
              unique(cricketFixtures.map((row) => row.eventSlug)).map((slug) => (
                <div key={slug}>
                  <h3>{eventBySlug(slug)?.name}</h3>
                  <FixturesTable rows={cricketFixtures.filter((row) => row.eventSlug === slug)} />
                </div>
              ))
            ) : (
              <Scoreboard title={`${tournament.day} ${tournament.month}`} rows={['Match 1', 'Match 2', 'Match 3']} note={`The fixture list for ${tournament.day} ${tournament.month} goes up here once teams are confirmed.`} />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
