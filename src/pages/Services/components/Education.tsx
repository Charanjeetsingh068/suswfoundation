import Picture from '../../../components/media/Picture';
import { photos } from '../../../data/photos';
import { serviceBySlug } from '../../../data/services';
import { Ask, Say } from './Parts';

const service = serviceBySlug('education');
/** The first four of `includes` are education, the rest is welfare. */
const parts = [{ name: 'Education', items: service.includes.slice(0, 4) }, { name: 'Welfare', items: service.includes.slice(4) }];

/** Education first, then the other work outside sport, beside one picture; under them the two lists. Home links here. */
export default function Education() {
  return (
    <section id={service.slug} className="section section--white serve serve--lists">
      <div className="wrap">
        <div className="serve__in">
          <div><Say service={service} /><Ask service={service} /></div>
          <div className="serve__photo" data-motion="settle"><Picture photo={photos.pupils} sizes="(min-width: 1024px) 58vw, 100vw" /></div>
        </div>
        <ul className="stages" data-motion="mark">
          {parts.map(({ name, items }) => <li key={name}><b>{name}</b><ul className="plain-rows">{items.map((item) => <li key={item}>{item}</li>)}</ul></li>)}
        </ul>
      </div>
    </section>
  );
}
