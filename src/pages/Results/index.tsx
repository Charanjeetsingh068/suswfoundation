import type { ReactNode } from 'react';
import HeadArt from '../../components/drawings/HeadArt';
import Runner from '../../components/drawings/Runner';
import CtaBand from '../../components/ui/CtaBand';
import Facts from '../../components/ui/Facts';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { athleticsResults, cricketFixtures } from '../../data/results';
import { athleticsTerms, cricketTerms } from '../../data/sports';
import AthleticsTable from './components/AthleticsTable';
import FixturesTable from './components/FixturesTable';

function Tables({ title, children }: { title: string; children: ReactNode }) {
  return <section className="section section--white"><div className="wrap"><SectionHeading title={title} />{children}</div></section>;
}

/** Results once there are any, and always how to read them. */
export default function Results() {
  return (
    <>
      <Seo />
      <PageHead art="watch" title="Fixtures and results" crumb="Results">
        <p>We publish times, distances and scores here after each event. Here is how to read them.</p>
      </PageHead>
      {athleticsResults.length > 0 && <Tables title="Athletics results"><AthleticsTable rows={athleticsResults} /></Tables>}
      {cricketFixtures.length > 0 && <Tables title="Cricket results"><FixturesTable rows={cricketFixtures} /></Tables>}
      <section className="duo">
        <div className="duo__art duo__art--track" aria-hidden="true"><div data-drift="14"><Runner who="man" echoes={4} /></div></div>
        <div className="duo__text">
          <SectionHeading title="Reading a race result">What the figures and letters on an athletics sheet mean.</SectionHeading>
          <Facts rows={athleticsTerms} />
        </div>
      </section>
      <section className="duo duo--flip">
        <div className="duo__art duo__art--wicket" aria-hidden="true"><HeadArt art="cricket" /></div>
        <div className="duo__text">
          <SectionHeading title="Reading a scorecard">The short forms you will see after a cricket match.</SectionHeading>
          <Facts rows={cricketTerms} />
        </div>
      </section>
      <CtaBand title="Get your name on the sheet" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
