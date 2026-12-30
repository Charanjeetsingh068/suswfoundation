import Picture from '../../../components/media/Picture';
import CheckList from '../../../components/ui/CheckList';
import { photos } from '../../../data/photos';
import { serviceBySlug } from '../../../data/services';
import { Ask, Say } from './Parts';

const service = serviceBySlug('competitions');

/** The photograph runs to the edge of the screen, as at a finish line. */
export default function Competitions() {
  return (
    <section id={service.slug} className="section section--mown serve serve--edge">
      <div className="serve__words">
        <Say service={service} />
        <CheckList items={service.includes} />
        <Ask service={service} />
      </div>
      <div className="serve__photo" data-motion="settle"><Picture photo={photos.flag} sizes="(min-width: 1440px) 68vw, (min-width: 1024px) 125vw, 100vw" /></div>
    </section>
  );
}
