import { images } from '../../../data/images';
import { legacy } from '../../../data/legacy';

/** A small place for the man the foundation is named after. The four years stand beside the words where there is room; a phone has them on Home. */
export default function HisName() {
  const { udhamSingh: photo } = images;
  return (
    <section className="section section--mown" id="his-name" aria-labelledby="his-name-title">
      <div className="wrap his-name">
        <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 640px) 15rem, 6rem" width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
        <div className="his-name__words" data-motion="quiet">
          <h2 id="his-name-title">Whose name we carry</h2>
          <p>Shaheed Udham Singh was born in Sunam, Punjab, in 1899. He was nineteen when troops fired on the crowd at Jallianwala Bagh, and he waited 21 years to answer for it. We carry his name for players who also have to be patient and keep going.</p>
          <p className="his-name__credit">{photo.credit}</p>
        </div>
        <ol className="his-name__years" data-motion="quiet">{legacy.map(({ year, title }) => <li key={year}><b>{year}</b> <span>{title}</span></li>)}</ol>
      </div>
    </section>
  );
}
