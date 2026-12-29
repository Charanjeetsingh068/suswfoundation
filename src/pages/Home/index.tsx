import HeadArt from '../../components/drawings/HeadArt';
import Runner from '../../components/drawings/Runner';
import ScaleBars from '../../components/drawings/ScaleBars';
import AskPanel from '../../components/ui/AskPanel';
import CtaBand from '../../components/ui/CtaBand';
import Faq from '../../components/ui/Faq';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { generalQuestions } from '../../data/services';
import { site } from '../../data/site';
import { contactLink } from '../../data/topics';
import AtAGlance from './components/AtAGlance';
import Hero from './components/Hero';
import HowToEnter from './components/HowToEnter';
import Legacy from './components/Legacy';
import Programme from './components/Programme';
import ServiceStack from './components/ServiceStack';
import SponsorNames from './components/SponsorNames';
import SportBlock from './components/SportBlock';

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
      <Programme />
      <SportBlock
        title="Two sprints and a jump"
        text="For boys and girls, Under 12 to Under 20. Here is how far each event is, all drawn to one scale."
        ground="track"
        art={<div data-drift="12"><Runner who="woman" echoes={3} /></div>}
        links={[{ label: 'All about athletics', to: '/athletics' }, { label: 'Register as an athlete', to: contactLink('athletics') }]}
      >
        <ScaleBars />
      </SportBlock>
      <SportBlock
        title="Bring your team"
        text="A tournament for local sides. One captain, one form, and we take it from there."
        ground="wicket"
        art={<HeadArt art="cricket" />}
        checks={['Team name and village or city', 'Captain’s name and mobile number', 'The names of your players']}
        links={[{ label: 'All about cricket', to: '/cricket' }, { label: 'Enter a cricket team', to: contactLink('cricket') }]}
      />
      <HowToEnter />
      <Legacy />
      <section className="section">
        <div className="wrap split split--ask">
          <div>
            <SectionHeading title="Common questions" />
            <AskPanel />
          </div>
          <Faq items={generalQuestions} />
        </div>
      </section>
      <SponsorNames />
      <CtaBand title="On your marks" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
