/** Label and value pairs, ruled like a match sheet. */
export default function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="facts" data-motion="start">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
