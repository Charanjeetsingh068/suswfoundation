import RunLine from './RunLine';

/** Titles set large with one plain explanation each. */
export default function InfoRows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="aims aims--large" data-motion="start">
      {items.map(({ title, text }) => <li key={title} className="run-row"><RunLine /><h3>{title}</h3><p>{text}</p></li>)}
    </ul>
  );
}
