/** Scoreboard waiting for the first result. */
export default function Scoreboard({ title, rows, note }: { title: string; rows: string[]; note: string }) {
  return (
    <figure className="board">
      <div aria-hidden="true">
        <p className="board__title">{title}</p>
        <ol>{rows.map((row) => <li key={row}><span>{row}</span><b>TBA</b></li>)}</ol>
      </div>
      <figcaption>{note}</figcaption>
    </figure>
  );
}
