import { Link } from 'react-router-dom';
import { images } from '../../../data/images';

/** Quiet on purpose: one portrait, few words, a slow fade. */
export default function Legacy() {
  const { portrait } = images;
  return (
    <section className="duo duo--legacy">
      <div className="duo__art">
        <img src={portrait.src} width={portrait.width} height={portrait.height} alt={portrait.alt} loading="lazy" />
      </div>
      <div className="duo__text" data-motion="quiet">
        <h2>Whose name we carry</h2>
        <p>
          Udham Singh was born in Sunam, Punjab, on 26 December 1899. In 1940 he was hanged in London for avenging the
          massacre at Jallianwala Bagh.
        </p>
        <p>Our athletics day, 26 December, is his birth anniversary.</p>
        <p><Link className="text-link" to="/about">Read his story</Link></p>
      </div>
    </section>
  );
}
