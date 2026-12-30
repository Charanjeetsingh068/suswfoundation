import RunLine from './RunLine';

/** Titles set large with one plain explanation each. */
export default function InfoRows({ items, across }: { items: { title: string; text: string }[]; /** Side by side on a wide screen. */ across?: boolean }) {
  return (
    <ul className={`aims aims--large${across ? ' aims--across' : ''}`} data-motion="start">
      {items.map(({ title, text }) => <li key={title} className="run-row"><RunLine /><h3>{title}</h3><p>{text}</p></li>)}
    </ul>
  );
}
