import Picture from '../../../components/media/Picture';
import { photos } from '../../../data/photos';
import { serviceBySlug } from '../../../data/services';
import { Ask, Say } from './Parts';

const service = serviceBySlug('coaching');
const [camps, workshops, grounds] = service.includes;
const stages = [{ when: 'First', items: [camps, workshops] }, { when: 'Then', items: [grounds] }];

/** What comes first and what comes later, so nobody expects an academy today. */
export default function Coaching() {
  return (
    <section id={service.slug} className="section section--white serve serve--stages">
      <div className="wrap serve__in">
        <div>
          <Say service={service} />
          <ol className="stages" data-motion="start">
            {stages.map(({ when, items }) => <li key={when}><b>{when}</b><ul className="plain-rows">{items.map((item) => <li key={item}>{item}</li>)}</ul></li>)}
          </ol>
          <Ask service={service} />
        </div>
        <div className="serve__photo" data-motion="settle"><Picture photo={photos.trackStart} sizes="(min-width: 1024px) 50vw, 100vw" /></div>
      </div>
    </section>
  );
}
