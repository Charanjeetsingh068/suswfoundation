import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import Goals from './components/Goals';
import HisName from './components/HisName';
import Letterhead from './components/Letterhead';
import TeamList from './components/TeamList';
import WhoWeAre from './components/WhoWeAre';

export default function About() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.hands} title="A sports trust from Ambala" crumb="About">
        <p>For young players from every village and town, whatever their background.</p>
      </PageHead>
      <WhoWeAre />
      <Goals />
      <TeamList />
      <Letterhead />
      <HisName />
      <CtaBand title="Join us at the ground" text="See what we can do for a player, a parent or a team." to="/services" label="See our services" />
    </>
  );
}
