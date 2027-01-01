import Picture from '../../components/media/Picture';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import ContactForm from './components/ContactForm';
import OfficeMap from './components/OfficeMap';
import Ways from './components/Ways';

export default function Contact() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.onThePhone} title="Contact the foundation" crumb="Contact">
        <p>Enter an event, offer your support or ask a question, all in one short form.</p>
      </PageHead>
      <Ways />
      <section className="section section--white" id="form">
        <div className="wrap">
          <SectionHeading title="Write to us">Your name, your number and what it is about. It comes straight to our mailbox, or send it on WhatsApp.</SectionHeading>
          <div className="form-split">
            <div className="form-split__photo form-split__photo--wide"><Picture photo={photos.phoneOnTheField} sizes="(min-width: 1024px) 60vw, 100vw" /></div>
            <ContactForm />
          </div>
        </div>
      </section>
      <OfficeMap />
    </>
  );
}
