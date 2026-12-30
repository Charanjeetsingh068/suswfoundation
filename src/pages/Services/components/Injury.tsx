import Runner from '../../../components/drawings/Runner';
import Picture from '../../../components/media/Picture';
import { photos } from '../../../data/photos';
import { serviceBySlug } from '../../../data/services';
import { Ask, Say } from './Parts';

const service = serviceBySlug('injury-care');

/** Three stops on the way back to the ground. The line is walked with the scroll. */
export default function Injury() {
  return (
    <section id={service.slug} className="section section--white serve serve--way">
      <div className="wrap">
        <div className="serve__in">
          <div>
            <Say service={service} />
            <Ask service={service} />
          </div>
          <div className="serve__photo" data-motion="settle"><Picture photo={photos.hurtKnee} sizes="(min-width: 1024px) 58vw, 100vw" /></div>
        </div>
        <div className="way" data-motion="recover">
          <div className="way__line" aria-hidden="true"><i /><Runner who="man" /></div>
          <ol aria-label="The way back">{service.includes.map((item) => <li key={item}>{item}</li>)}</ol>
        </div>
      </div>
    </section>
  );
}
