import { Link } from 'react-router-dom';
import { images } from '../../../data/images';
import { legacy } from '../../../data/legacy';

/** His photograph stands in the middle, large and untouched. Why we carry his name is on one side, his four years on the other. */
export default function Legacy() {
  const { udhamSingh: photo } = images;
  return (
    <section className="tribute">
      <div className="wrap tribute__in">
        <div className="tribute__words" data-motion="quiet">
          <h2>Whose name we carry</h2>
          <p>Shaheed Udham Singh was nineteen when troops fired on the crowd at Jallianwala Bagh. He waited 21 years to answer for it.</p>
          <p>We named the foundation after him, for young players who also have to be patient and keep going.</p>
          <Link className="text-link" to="/about">Read his story</Link>
        </div>
        <figure className="tribute__photo" data-motion="quiet">
          <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
          <figcaption><b>Shaheed Udham Singh</b>Photograph: Punjab State Archives</figcaption>
        </figure>
        <ol className="tribute__years">
          {legacy.map(({ year, title }) => <li key={year}><b>{year}</b><span>{title}</span></li>)}
        </ol>
      </div>
    </section>
  );
}
