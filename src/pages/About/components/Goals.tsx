import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { aims } from '../../../data/legacy';

/** The four aims of the deed. The open one brings its own photograph, wiped across the last. */
export default function Goals() {
  const [open, setOpen] = useState(0);
  return (
    <section className="goals">
      <div className="goals__in">
        <div className="goals__words">
          <SectionHeading title="What we set out to do">Four aims from our trust deed, for the whole of India.</SectionHeading>
          <ol className="goals__list" data-motion="start">
            {aims.map(({ title, text, link }, i) => (
              <li key={title} className={i === open ? 'is-open' : undefined}>
                <h3><button type="button" aria-expanded={i === open} aria-controls={`aim-${i}`} onClick={() => setOpen(i)}><span className="goals__number" aria-hidden="true">{i + 1}</span>{title}<Plus aria-hidden="true" /></button></h3>
                <div className="goals__text" id={`aim-${i}`}><div><p>{text}</p><Link className="text-link" to={link.to}>{link.label}</Link></div></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="goals__stage" data-motion="settle">
          {aims.map(({ title, photo }, i) => (
            <div key={title} className={`goals__photo${i === open ? ' is-shown' : ''}`} aria-hidden={i !== open}><Picture photo={photo} sizes="(min-width: 1440px) 91vw, (min-width: 1024px) 131vw, 118vw" /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
