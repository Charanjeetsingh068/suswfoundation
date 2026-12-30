import Facts from '../../components/ui/Facts';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { addressLine, site } from '../../data/site';
import { photos } from '../../data/photos';
import ContactForm from './components/ContactForm';
import OfficeMap from './components/OfficeMap';
import Ways from './components/Ways';

export default function Contact() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.message} title="Contact the foundation" crumb="Contact">
        <p>Enter an event, ask about a ground, or ask for help for a player. It all starts here.</p>
      </PageHead>
      <Ways />
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Write to us">Pick a subject and fill in the gaps. Your message writes itself, and you send it from your own WhatsApp or email.</SectionHeading>
          <ContactForm />
        </div>
      </section>
      <section className="section section--mown">
        <div className="wrap split">
          <div>
            <SectionHeading title="Our office" />
            <Facts
              rows={[
                ['Address', addressLine],
                ...(site.officeHours ? [['Office hours', site.officeHours] as [string, string]] : []),
                ['Before you visit', 'Please call first, so that someone is at the office to meet you.'],
              ]}
            />
          </div>
          <OfficeMap />
        </div>
      </section>
    </>
  );
}
