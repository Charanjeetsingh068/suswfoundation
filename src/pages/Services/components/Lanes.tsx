import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { services } from '../../../data/services';
import { serviceLink } from '../../../data/topics';
import type { Photo } from '../../../types';

/** Pictures of their own, so none comes twice on the page. */
const pictures: Record<string, Photo> = {
  competitions: photos.longJump,
  coaching: photos.shoes,
  'player-support': photos.kit,
  'injury-care': photos.knee,
  inclusion: photos.hands,
  education: photos.brothers,
};

/** For anyone still unsure: the services in their own words. The lane they point at opens, and a click opens the form on that subject. */
export default function Lanes() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section section--white lanes">
      <div className="wrap">
        <SectionHeading title="What do you need?">Not sure which service it is? Pick your lane and write to us.</SectionHeading>
        <div className="lanes__box">
          <ol className="lanes__list" aria-label="What do you need?" data-motion="shutter">
            {services.map(({ slug, title, need, topic }, i) => (
              <li key={slug} className={i === open ? 'is-open' : undefined} onPointerEnter={(e) => e.pointerType !== 'touch' && setOpen(i)} onFocus={() => setOpen(i)}>
                <Link to={serviceLink(topic)}>
                  <div className="lanes__photo"><Picture photo={pictures[slug]} plain sizes="(min-width: 1024px) 52vw, (min-width: 640px) 50vw, 7rem" tall={{ when: '(min-width: 1024px)', sizes: '(min-width: 1440px) 32vw, 33vw' }} /></div>
                  <div className="lanes__words"><b>{need}</b> <span>{title}</span></div>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
