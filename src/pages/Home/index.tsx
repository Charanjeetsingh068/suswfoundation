import { Link } from 'react-router-dom';
import CtaBand from '../../components/ui/CtaBand';
import Faq from '../../components/ui/Faq';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { generalQuestions } from '../../data/services';
import { site } from '../../data/site';
import { contactLink } from '../../data/topics';
import AtAGlance from './components/AtAGlance';
import GalleryPreview from './components/GalleryPreview';
import Hero from './components/Hero';
import HowToEnter from './components/HowToEnter';
import Legacy from './components/Legacy';
import ServiceStack from './components/ServiceStack';
import SponsorNames from './components/SponsorNames';
import SupportStrip from './components/SupportStrip';
import SportScene from './components/SportScene';

const organization = {
  '@type': 'SportsOrganization',
  name: site.name,
  sport: ['Athletics', 'Cricket'],
  slogan: site.tagline,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: 'IN',
  },
  ...(site.url && { url: site.url, logo: `${site.url}/apple-touch-icon.png` }),
};

export default function Home() {
  return (
    <>
      <Seo jsonLd={organization} />
      <Hero />
      <AtAGlance />
      <ServiceStack />
      <SportScene
        photo={photos.runners}
        title="Two sprints and a jump"
        text="The 100 m, the 200 m and the long jump, for boys and girls from Under 12 to Under 20. You enter for yourself; no club is needed."
        links={[{ label: 'All about athletics', to: '/athletics' }, { label: 'Register as an athlete', to: contactLink('athletics') }]}
      />
      <SportScene
        flip
        photo={photos.batter}
        title="Bring your team"
        text="A tournament for local sides on an open ground. The captain sends one form with the names of the players."
        links={[{ label: 'All about cricket', to: '/cricket' }, { label: 'Enter a cricket team', to: contactLink('cricket') }]}
      />
      <HowToEnter />
      <GalleryPreview />
      <SupportStrip />
      <Legacy />
      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHeading title="Common questions" />
            <p><Link className="text-link" to="/services#questions">All questions</Link></p>
          </div>
          <Faq items={generalQuestions.filter(({ onHome }) => onHome)} />
        </div>
      </section>
      <SponsorNames />
      <CtaBand title="On your marks" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
