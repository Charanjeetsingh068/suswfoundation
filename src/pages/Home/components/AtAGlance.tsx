import { ArrowRight, BookOpen, Medal, Timer, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const facts = [
  { Icon: Timer, term: 'Athletics', text: '100 m, 200 m and long jump.', to: '/athletics' },
  { Icon: Trophy, term: 'Cricket', text: 'Tournaments for local teams.', to: '/cricket' },
  { Icon: BookOpen, term: 'Education', text: 'An aim of our trust: school, skills and scholarships.', to: '/services#education' },
  { Icon: Medal, term: 'Two sports', text: 'Athletics and cricket, with equal weight.', to: '/events' },
];

/** Straight after the banner: who we are in one breath, and four plain facts beside it. No pictures; the film has just played. */
export default function AtAGlance() {
  return (
    <section className="section section--white glance">
      <div className="wrap glance__in">
        <div className="glance__who" data-motion="start">
          <h2>Who we are</h2>
          <p>A public charitable trust at Saha in Ambala. We hold athletics meets and cricket tournaments, and help players from weaker sections with kit, coaching, travel and treatment.</p>
          <Link className="text-link" to="/about">About the foundation</Link>
        </div>
        <dl className="glance__facts" data-motion="start">
          {facts.map(({ Icon, term, text, to }) => (
            <div key={term} className="fact">
              <dt><Icon aria-hidden="true" /><Link to={to}>{term}<ArrowRight aria-hidden="true" /></Link></dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
