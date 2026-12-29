import { legacy } from '../../../data/legacy';

const [start, end] = [1899, 1975];

/** His life on one line, each year in its true place. Quiet: nothing here but a slow fade. */
export default function LifeDates() {
  return (
    <section className="section section--mown">
      <div className="wrap">
        <h2>His life in four moments</h2>
        <div className="life-line" data-motion="quiet" aria-hidden="true">
          <svg viewBox="0 0 1000 24" preserveAspectRatio="none">
            <path d="M0 12 H1000" />
            {legacy.map(({ year }) => <path key={year} d={`M${((year - start) / (end - start)) * 1000} 0 V24`} />)}
          </svg>
          <p>Drawn to scale: he waited 21 years between Jallianwala Bagh and Caxton Hall.</p>
        </div>
        <ol className="life" data-motion="quiet">
          {legacy.map(({ year, title, text }) => (
            <li key={year}>
              <h3><b>{year}</b> <span>{title}</span></h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
