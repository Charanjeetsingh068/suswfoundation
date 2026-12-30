import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import Stories from './components/Stories';

export default function Media() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.runOut} title="News from the foundation" crumb="News">
        <p>What we are organising, and why we set up the trust.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Latest" />
          <Stories />
        </div>
      </section>
      <CtaBand title="See the ground" text="Photos and films are in the gallery." to="/gallery" label="Open the gallery" />
    </>
  );
}
