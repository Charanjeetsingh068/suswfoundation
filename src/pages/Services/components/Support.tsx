import { Bus, GraduationCap, Shirt, Timer } from 'lucide-react';
import Picture from '../../../components/media/Picture';
import { photos } from '../../../data/photos';
import { serviceBySlug } from '../../../data/services';
import { Ask, Say } from './Parts';

const service = serviceBySlug('player-support');
/** In the order of `includes`: scholarships, kit, coaching, travel. */
const icons = [GraduationCap, Shirt, Timer, Bus];

/** The four things a good player may lack, beside a player who is ready. */
export default function Support() {
  return (
    <section id={service.slug} className="section section--mown serve serve--three">
      <div className="wrap serve__in">
        <div>
          <Say service={service} />
          <Ask service={service} />
        </div>
        <div className="serve__photo" data-motion="settle"><Picture photo={photos.keeperBoy} sizes="(min-width: 1280px) 58vw, (min-width: 1024px) 50vw, 100vw" /></div>
        <ul className="needs" data-motion="draw">
          {service.includes.map((item, i) => {
            const Icon = icons[i];
            return <li key={item}><Icon aria-hidden="true" /><span>{item}</span></li>;
          })}
        </ul>
      </div>
    </section>
  );
}
