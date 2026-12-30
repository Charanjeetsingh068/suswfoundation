import GroundFilm from '../../../components/media/GroundFilm';
import Button from '../../../components/ui/Button';
import TypeLine from './TypeLine';
import Words from '../../../components/ui/Words';
import { groundFilm } from '../../../data/gallery';
import { site } from '../../../data/site';

const help = ['coaching', 'kit', 'travel'];

/** Banner: the film of an open ground across the whole width and the words on it. */
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__stage">
        <div className="hero__film" data-zoom><GroundFilm film={groundFilm} auto sizes="(min-width: 1024px) 86vw, 125vw" upright="100vw" /></div>
        <div className="wrap hero__text">
          <h1><Words>Athletics and cricket in Ambala</Words></h1>
          <p className="hero__lead">A public charitable trust for young players. We organise athletics meets and cricket tournaments.</p>
          <TypeLine lead="We help with" words={help} full="coaching, kit, travel and injury care." />
          <div className="actions">
            <Button look="cta" to="/register">Register now</Button>
            <Button look="line-light" to="/services">See our services</Button>
          </div>
          <p className="hero__tagline">{site.tagline}</p>
        </div>
      </div>
    </section>
  );
}
