import CtaBand from '../../components/ui/CtaBand';
import Seo from '../../components/ui/Seo';
import { site } from '../../data/site';
import AthleticsBlock from './components/AthleticsBlock';
import CricketBlock from './components/CricketBlock';
import Hero from './components/Hero';
import HowToEnter from './components/HowToEnter';
import Legacy from './components/Legacy';
import Numbers from './components/Numbers';
import ReactionTest from './components/ReactionTest';
import SponsorNames from './components/SponsorNames';
import WhatWeDo from './components/WhatWeDo';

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
      <Numbers />
      <AthleticsBlock />
      <CricketBlock />
      <ReactionTest />
      <HowToEnter />
      <Legacy />
      <WhatWeDo />
      <SponsorNames />
      <CtaBand title="On your marks" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
