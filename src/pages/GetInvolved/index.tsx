import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { contactLink } from '../../data/topics';
import OfferForm from './components/OfferForm';
import Support from './components/Support';


export default function GetInvolved() {
  return (
    <>
      <Seo />
      <PageHead
        photo={photos.trophy}
        title="Sponsor or support us"
        crumb="Get involved"
        facts={[['Sponsor', 'an event or a single match'], ['Support', 'a player who cannot pay'], ['Yearly audit', 'required by our deed'], ['Not for profit', 'a public charitable trust']]}
      >
        <p>Put your name on an event, or help a player get to the start line.</p>
      </PageHead>
      <OfferForm />
      <Support />
      <CtaBand title="Ask us first" text="Not sure yet? Send us your question, or come and see us in Saha." to={contactLink('other')} label="Go to Contact" />
    </>
  );
}
