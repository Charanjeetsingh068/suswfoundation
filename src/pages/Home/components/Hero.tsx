import { Link } from 'react-router-dom';
import Ball from '../../../components/drawings/Ball';
import Runner from '../../../components/drawings/Runner';
import Button from '../../../components/ui/Button';
import Words from '../../../components/ui/Words';
import { site } from '../../../data/site';

const panels = [
  { sport: 'athletics', title: 'Athletics', facts: ['100 m and 200 m', 'Long jump', 'Under 12 to Under 20'], ground: 'track', art: <div data-drift="22"><Runner who="man" echoes={2} /></div> },
  { sport: 'cricket', title: 'Cricket', facts: ['Local teams', 'One form per team', 'Entered by the captain'], ground: 'crowd', art: <div data-spin="150"><Ball /></div> },
];

/** Banner: the words on the left, one upright panel for each sport on the right. */
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__text">
        <h1><Words>Athletics and cricket in Ambala</Words></h1>
        <p className="hero__lead">A public charitable trust for young players. We organise competitions and help with coaching, kit, travel and injury care.</p>
        <div className="actions">
          <Button look="cta" to="/register">Register now</Button>
          <Button look="line" to="/services">See our services</Button>
        </div>
        <p className="hero__tagline">{site.tagline}</p>
      </div>
      <div className="hero__panels">
        {panels.map(({ sport, title, facts, ground, art }) => (
          <div key={sport} className={`hero-panel hero-panel--${sport}`}>
            <div className={`ground ground--${ground}`} data-depth="26" aria-hidden="true" />
            <h2><Link to={`/${sport}`}>{title}</Link></h2>
            <ul>{facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
            <div className="hero-panel__art">{art}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
