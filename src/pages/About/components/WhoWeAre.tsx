import { Link } from 'react-router-dom';
import Picture from '../../../components/media/Picture';
import Words from '../../../components/ui/Words';
import { photos } from '../../../data/photos';

const facts = [['Public trust', 'not for profit'], ['Ambala', 'where it was founded'], ['All of India', 'area of work'], ['Yearly audit', 'required by our deed']];

const upright = { when: 'all', sizes: '(min-width: 1440px) 27vw, (min-width: 640px) 38vw, 42vw' };

/** The foundation in one breath, large and light. Its words come up to full strength with the scroll. */
export default function WhoWeAre() {
  return (
    <section className="section section--white" aria-labelledby="who">
      <div className="wrap who">
        <div className="who__words">
          <h2 id="who">Who we are</h2>
          <p className="who__say" data-motion="light"><Words>We are a public charitable trust, founded in Ambala in 2026 by nine people. We hold athletics meets and cricket tournaments, and we help young players with coaching, kit, travel and care after an injury.</Words></p>
          <Link className="text-link" to="/services">See what we do</Link>
        </div>
        <div className="who__photos" data-motion="glide">
          <div><Picture photo={photos.sunrise} tall={upright} /></div>
          <div><Picture photo={photos.bowlerRunning} tall={upright} /></div>
        </div>
        <ul className="who__facts">{facts.map(([value, label]) => <li key={value}><b>{value}</b> <span>{label}</span></li>)}</ul>
      </div>
    </section>
  );
}
