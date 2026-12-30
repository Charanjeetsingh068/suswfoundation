import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../../components/ui/SectionHeading';
import { services } from '../../../data/services';

/** All services at a glance, before anything else. */
export default function Overview() {
  return (
    <nav className="section section--white" aria-label="Services on this page">
      <div className="wrap">
        <SectionHeading title="Our services">Tap one to see what it gives, who it is for and how to ask.</SectionHeading>
        <ol className="overview" data-motion="start">
          {services.map(({ slug, title, short }) => (
            <li key={slug}>
              <Link to={`/services#${slug}`}>
                <span className="overview__name">{title}</span>
                <span className="overview__short">{short}</span>
                <ArrowDown aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
