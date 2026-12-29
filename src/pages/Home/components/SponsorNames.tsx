import SectionHeading from '../../../components/ui/SectionHeading';
import { sponsors } from '../../../data/sponsors';

export default function SponsorNames() {
  if (!sponsors.length) return null;
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading title="Our sponsors" />
        <ul className="names" data-motion="chalk">
          {sponsors.map(({ name, href }) => (
            <li key={name}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{name}</a> : name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
