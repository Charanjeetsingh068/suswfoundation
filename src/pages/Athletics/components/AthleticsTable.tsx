import type { AthleticsResult } from '../../../types';

export default function AthleticsTable({ rows }: { rows: AthleticsResult[] }) {
  const sorted = [...rows].sort((a, b) => `${a.discipline}${a.group}`.localeCompare(`${b.discipline}${b.group}`) || a.rank - b.rank);
  return (
    <table className="results">
      <thead><tr><th scope="col">Place</th><th scope="col">Athlete</th><th scope="col">From</th><th scope="col">Event</th><th scope="col">Time or distance</th></tr></thead>
      <tbody>
        {sorted.map((row) => (
          <tr key={`${row.discipline}-${row.group}-${row.rank}-${row.name}`}>
            <td data-label="Place">{row.rank}</td>
            <td data-label="Athlete">{row.name}</td>
            <td data-label="From">{row.club}</td>
            <td data-label="Event">{row.discipline}, {row.group}</td>
            <td data-label="Time or distance">{row.mark}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
