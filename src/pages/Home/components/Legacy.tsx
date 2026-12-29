import { Link } from 'react-router-dom';
import { images } from '../../../data/images';
import { legacy } from '../../../data/legacy';

/** Quiet on purpose: his photograph in a plain frame, his years on one line, a slow fade. */
export default function Legacy() {
  const { udhamSingh: photo } = images;
  return (
    <section className="section tribute">
      <div className="wrap tribute__in">
        <figure className="tribute__photo" data-motion="quiet">
          <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
          <figcaption>Shaheed Udham Singh. Photo: Punjab State Archives</figcaption>
        </figure>
        <div className="tribute__words" data-motion="quiet">
          <h2>Whose name we carry</h2>
          <p className="tribute__lead">He was twenty when troops fired on the crowd at Jallianwala Bagh. He gave his life in London for his answer to it. We take his patience and purpose onto the sports field.</p>
          <ol className="tribute__years">
            {legacy.map(({ year, title }) => <li key={year}><b>{year}</b><span>{title}</span></li>)}
          </ol>
          <p><Link className="text-link" to="/about">Read his story</Link></p>
        </div>
      </div>
    </section>
  );
}
