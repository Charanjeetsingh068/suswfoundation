import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import Cinema from './components/Cinema';
import Wall from './components/Wall';

export default function Gallery() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.warmUp} title="Gallery" crumb="Gallery">
        <p>Races, matches and the open grounds they are played on.</p>
      </PageHead>
      <Wall />
      <Cinema />
      <CtaBand title="Be in the next one" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
