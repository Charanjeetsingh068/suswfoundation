import { Link } from 'react-router-dom';
import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import Entry from './components/Entry';

const next = [
  { title: 'You write', text: 'Fill in the short form on this page.' },
  { title: 'You send', text: 'Send it from your own WhatsApp or email. Nothing is stored on this website.' },
  { title: 'We reply', text: 'We confirm the entry and tell you the date, the ground and the reporting time. Until then you are not registered.' },
];

export default function Register() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.startLine} title="Register for an event" crumb="Register">
        <p>Choose athletics or cricket and send us your name and number.</p>
      </PageHead>
      <Entry />
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="What happens next" />
          <RunOrder steps={next} label="What happens next" />
          <p className="after"><Link className="text-link" to="/faq">Questions before you enter</Link></p>
        </div>
      </section>
    </>
  );
}
