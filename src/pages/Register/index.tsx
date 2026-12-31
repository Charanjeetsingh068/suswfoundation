import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import PageHead from '../../components/ui/PageHead';
import Panels from '../../components/ui/Panels';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { sportEntryLink } from '../../data/entry';

const entries = [
  {
    title: 'I am an athlete',
    photo: photos.longJump,
    text: 'Boys and girls, Under 12 to Under 20. No club or school team needed.',
    listTitle: 'Keep ready',
    list: ['Your name and age group', 'The event you want to enter', 'A mobile number we can reach'],
    actions: <Button to={sportEntryLink('athletics')}>Enter as an athlete</Button>,
  },
  {
    title: 'I have a cricket team',
    photo: photos.match,
    text: 'The captain writes once for the whole team.',
    listTitle: 'Keep ready',
    list: ['Your team name', 'Your village or city', 'The captain’s name and mobile number'],
    actions: <Button to={sportEntryLink('cricket')}>Enter a cricket team</Button>,
  },
];
const next = [
  { title: 'You write', text: 'Fill in the short form on the page of the event. It turns into a message as you type.' },
  { title: 'You send', text: 'Send it from your own WhatsApp or email. Nothing is stored on this website.' },
  { title: 'We reply', text: 'We confirm the entry and tell you the date, the ground and the reporting time. Until then you are not registered.' },
];

export default function Register() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.startLine} title="Register for an event" crumb="Register">
        <p>Tell us who is entering. We take it from there.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Who is entering?" />
          <Panels label="Who is entering?" panels={entries} />
        </div>
      </section>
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
