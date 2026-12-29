interface Props {
  rows: [string, string][];
  /** `board` sets the values large, as on a scoreboard. */
  look?: 'sheet' | 'board';
}

/** Label and value pairs, ruled like a match sheet. */
export default function Facts({ rows, look = 'sheet' }: Props) {
  return (
    <dl className={look === 'board' ? 'fact-board' : 'facts'} data-motion={look === 'board' ? 'flap' : 'start'}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
