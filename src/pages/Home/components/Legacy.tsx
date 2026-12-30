import { Link } from 'react-router-dom';
import { images } from '../../../data/images';
import { legacy } from '../../../data/legacy';

/** His portrait stands in the middle, large. Why we carry his name is on one side, his four years on the other. */
export default function Legacy() {
  const { udhamSingh: photo } = images;
  return (
    <section className="tribute">
      <div className="wrap tribute__in">
        <div className="tribute__words" data-motion="quiet">
          <h2>Whose name we carry</h2>
          <p>Shaheed Udham Singh was nineteen when troops fired on the crowd at Jallianwala Bagh. He waited 21 years to answer for it.</p>
          <p>We named the foundation after him, for young players who also have to be patient and keep going.</p>
          <Link className="text-link" to="/about#his-name">Read his story</Link>
        </div>
        <figure className="tribute__photo" data-motion="quiet">
          <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 1024px) 34vw, 92vw" width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
          <figcaption><b>Shaheed Udham Singh</b>{photo.credit}</figcaption>
        </figure>
        <ol className="tribute__years">
          {legacy.map(({ year, title }) => <li key={year}><b>{year}</b><span>{title}</span></li>)}
        </ol>
      </div>
    </section>
  );
}
