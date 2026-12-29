import { Link } from 'react-router-dom';
import Ball from '../../../components/drawings/Ball';
import Runner from '../../../components/drawings/Runner';
import Button from '../../../components/ui/Button';
import { eventsBySport } from '../../../data/events';
import { site } from '../../../data/site';

const panels = [
  { sport: 'athletics', title: 'Athletics', art: <Runner who="man" /> },
  { sport: 'cricket', title: 'Cricket', art: <Ball /> },
] as const;

/** Banner: the words on the left, one upright panel for each sport on the right. */
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__text">
        <h1>Athletics and cricket in Ambala</h1>
        <p className="hero__lead">Run on 26 December. Play on 27 December. Open Ground, Ambala.</p>
        <div className="actions">
          <Button look="cta" to="/register">Register now</Button>
          <Button look="line" to="/events">See both days</Button>
        </div>
        <p className="hero__tagline">{site.tagline}</p>
      </div>
      <div className="hero__panels">
        {panels.map(({ sport, title, art }) => {
          const [event] = eventsBySport(sport);
          return (
            <div key={sport} className={`hero-panel hero-panel--${sport}`}>
              <p><b>{event.day}</b> {event.month}</p>
              <h2><Link to={`/${sport}`}>{title}</Link></h2>
              <div className="hero-panel__art">{art}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
