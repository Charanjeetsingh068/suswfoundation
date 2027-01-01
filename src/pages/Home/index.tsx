import { Link } from 'react-router-dom';
import CtaBand from '../../components/ui/CtaBand';
import Faq from '../../components/ui/Faq';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { generalQuestions } from '../../data/services';
import { site } from '../../data/site';
import AtAGlance from './components/AtAGlance';
import GalleryPreview from './components/GalleryPreview';
import Hero from './components/Hero';
import HowToEnter from './components/HowToEnter';
import Legacy from './components/Legacy';
import ServiceStack from './components/ServiceStack';
import SponsorNames from './components/SponsorNames';
import SupportStrip from './components/SupportStrip';
import Sports from './components/Sports';

const organization = {
  '@type': 'SportsOrganization',
  name: site.name,
  sport: ['Athletics', 'Cricket'],
  slogan: site.tagline,
  sameAs: site.social.map(({ href }) => href).filter(Boolean),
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
      <Sports />
      <HowToEnter />
      <GalleryPreview />
      <SupportStrip />
      <Legacy />
      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHeading title="Common questions" />
            <p><Link className="text-link" to="/faq">All questions</Link></p>
          </div>
          <Faq items={generalQuestions.filter(({ onHome }) => onHome)} />
        </div>
      </section>
      <SponsorNames />
      <CtaBand title="On your marks" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
