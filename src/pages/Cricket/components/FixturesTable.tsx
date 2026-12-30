import type { CricketFixture } from '../../../types';

export default function FixturesTable({ rows }: { rows: CricketFixture[] }) {
  return (
    <table className="results">
      <thead><tr><th scope="col">Match</th><th scope="col">Teams</th><th scope="col">Time</th><th scope="col">Result</th></tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.match}>
            <td data-label="Match">{row.match}</td>
            <td data-label="Teams">{row.teamA} v {row.teamB}</td>
            <td data-label="Time">{row.time}</td>
            <td data-label="Result">{row.result ?? 'To be played'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
