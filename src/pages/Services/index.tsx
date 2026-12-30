import { Link } from 'react-router-dom';
import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { askSteps } from '../../data/services';
import Coaching from './components/Coaching';
import Competitions from './components/Competitions';
import Education from './components/Education';
import Everyone from './components/Everyone';
import Injury from './components/Injury';
import Lanes from './components/Lanes';
import Overview from './components/Overview';
import Support from './components/Support';

export default function Services() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.coach} title="What we do for players" crumb="Services">
        <p>From a first race to the way back after an injury, and how to ask for it.</p>
      </PageHead>
      <Overview />
      <Competitions />
      <Coaching />
      <Support />
      <Injury />
      <Everyone />
      <Education />
      <Lanes />
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="How to ask for help">What we can give depends on the funds the trust has, so we always tell you first what is possible.</SectionHeading>
          <RunOrder steps={askSteps} label="How to ask for help" />
          <p className="after"><Link className="text-link" to="/faq">Questions people ask us</Link></p>
        </div>
      </section>
      <CtaBand title="Tell us what you need" text="Call, write or visit our office in Saha, Ambala." to="/contact#form" label="Contact us" />
    </>
  );
}
