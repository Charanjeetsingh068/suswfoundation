import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { contactLink } from '../../data/topics';
import Packages from './components/Packages';
import Support from './components/Support';

export default function GetInvolved() {
  return (
    <>
      <Seo />
      <PageHead
        photo={photos.kit}
        title="Sponsor or support us"
        crumb="Get involved"
        facts={[['Sponsor', 'an event, a kit or a match'], ['Support', 'a player who cannot pay'], ['Yearly audit', 'required by our deed'], ['Not for profit', 'a public charitable trust']]}
      >
        <p>Put your name on an event, or help a player get to the start line.</p>
      </PageHead>
      <Packages />
      <Support />
      <CtaBand title="Talk to us" text="Tell us what you have in mind. A short message is enough to start." to={contactLink('sponsor')} label="Write to us" />
    </>
  );
}
