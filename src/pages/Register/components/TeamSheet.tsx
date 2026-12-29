/** Scorebook page that fills in as the captain types. */
export default function TeamSheet({ team, players }: { team: string; players: string[] }) {
  const rows = Math.max(11, players.length);
  return (
    <div className="team-card" aria-hidden="true">
      <p className="team-card__name">{team || 'Your team'}</p>
      <ol>{Array.from({ length: rows }, (_, i) => <li key={i}>{players[i] ?? ''}</li>)}</ol>
    </div>
  );
}
