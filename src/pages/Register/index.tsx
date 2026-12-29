import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import ChooseEntry from './components/ChooseEntry';

const next = [
  { title: 'You write', text: 'Fill in the short form on the Contact page. It turns into a message as you type.' },
  { title: 'You send', text: 'Send it from your own WhatsApp or email. Nothing is stored on this website.' },
  { title: 'We reply', text: 'We confirm the entry and tell you the date, the ground and the reporting time. Until then you are not registered.' },
];

export default function Register() {
  return (
    <>
      <Seo />
      <PageHead art="relay" title="Register for an event" crumb="Register">
        <p>Tell us who is entering. We take it from there.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap"><ChooseEntry /></div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="What happens next" />
          <RunOrder steps={next} label="What happens next" />
        </div>
      </section>
    </>
  );
}
