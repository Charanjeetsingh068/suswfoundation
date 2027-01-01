import { Link } from 'react-router-dom';
import SectionHeading from '../../../components/ui/SectionHeading';
import { team } from '../../../data/team';
import { offerLink } from '../../../data/offers';
import { contactLink } from '../../../data/topics';

/** Twelve equal places: the title takes three of them, the nine people the rest. */
export default function TeamList() {
  return (
    <section className="section section--navy">
      <div className="wrap team">
        <div className="team__lead">
          <SectionHeading title="The nine who started it">The founding board, named in the trust deed: six office holders and three executive members.</SectionHeading>
          <div className="team__more" data-motion="start">
            <p>The trust is not for profit. Every year a chartered accountant has to check the accounts, as the deed asks.</p>
            <p className="team__links"><Link className="text-link" to={contactLink('support')}>Ask for help for a player</Link> <Link className="text-link" to={offerLink()}>Sponsor or support us</Link></p>
          </div>
        </div>
        <ol className="team-sheet" data-motion="shutter">
          {team.map(({ name, role, photo }) => (
            <li key={name}>
              <img src={photo} alt={name} width={240} height={280} loading="lazy" />
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
