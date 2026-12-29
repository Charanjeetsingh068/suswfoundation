import { site } from '../../data/site';
import Runner from '../drawings/Runner';
import ContactLinks from './ContactLinks';
import SocialLinks from './SocialLinks';

type Props = { contact?: Pick<typeof site, 'phone' | 'email' | 'social'> };

/** A track lane: the runner sprints along it once, from the motto to the phone number. */
export default function TopBar({ contact = site }: Props) {
  return (
    <aside className="top-bar" aria-label="Contact details">
      <div className="wrap top-bar__in">
        <p className="top-bar__motto">{site.motto}</p>
        <div className="top-bar__lane"><div className="top-bar__sprint"><Runner who="man" /></div></div>
        <ContactLinks phone={contact.phone} email={contact.email} />
        <SocialLinks social={contact.social} />
      </div>
    </aside>
  );
}
