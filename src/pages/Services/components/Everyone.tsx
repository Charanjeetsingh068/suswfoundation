import Picture from '../../../components/media/Picture';
import { photos } from '../../../data/photos';
import { serviceBySlug } from '../../../data/services';
import { Ask, Say } from './Parts';

const service = serviceBySlug('inclusion');
/** In the order of `includes`: girls and women, rural youth, differently-abled players. */
const pictures = [photos.girl, photos.laneCricket, photos.paraJump];

/** Three photographs of one size: nobody is shown smaller than the others. */
export default function Everyone() {
  return (
    <section id={service.slug} className="section section--mown serve serve--four">
      <div className="wrap serve__in">
        <div><Say service={service} /><Ask service={service} /></div>
        <ul className="trio" data-motion="glide">
          {service.includes.map((item, i) => (
            <li key={item}>
              <div className="trio__photo"><Picture photo={pictures[i]} sizes="(min-width: 640px) 64vw, 60vw" tall={{ when: '(min-width: 640px)', sizes: '40vw' }} /></div>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
