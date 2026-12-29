import { legacy } from '../../../data/legacy';

export default function LifeDates() {
  return (
    <section className="section section--mown">
      <div className="wrap">
        <h2>His life in five dates</h2>
        <ol className="life" data-motion="quiet">
          {legacy.map(({ date, text }) => (
            <li key={date}>
              <h3>{date}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
