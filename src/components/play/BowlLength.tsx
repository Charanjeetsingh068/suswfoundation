import { useState } from 'react';

const M = 44; // pixels per metre
const ground = 150;
const stumps = 960; // batter's end
const hand = stumps - 18.9 * M; // the ball leaves the hand over the popping crease

/** Metres from the batter's stumps. `at` is where this ball pitches, `high` its height at the stumps. */
const lengths = [
  { name: 'Yorker', from: 0, to: 2, at: 1.2, high: 0.15, text: "Pitches at the batter's feet, on the popping crease. Hard to get under." },
  { name: 'Full', from: 2, to: 6, at: 4, high: 0.4, text: 'About 2 to 6 m from the stumps. Time to swing, and time for the batter to drive.' },
  { name: 'Good length', from: 6, to: 8, at: 7, high: 0.72, text: 'About 6 to 8 m from the stumps. The batter cannot tell whether to go forward or back.' },
  { name: 'Short', from: 8, to: 12, at: 10, high: 1.3, text: 'More than 8 m from the stumps. It climbs over the stumps towards the chest.' },
];

/** Side view of the pitch: choose a length and see where the ball bounces. */
export default function BowlLength() {
  const [picked, setPicked] = useState(2);
  const { name, from, to, at, high, text } = lengths[picked];
  const bounce = stumps - at * M;
  const endY = ground - high * M;

  return (
    <div className="bowl has-motion">
      <div className="filter" role="group" aria-label="Bowling length">
        {lengths.map((length, i) => (
          <button key={length.name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{length.name}</button>
        ))}
      </div>
      <svg className="bowl__view" viewBox="60 0 960 200" aria-hidden="true">
        <rect className="bowl__zone" x={stumps - to * M} y={ground} width={(to - from) * M} height="22" />
        <line className="bowl__ground" x1="60" x2="1020" y1={ground} y2={ground} />
        {[stumps - 20.12 * M, stumps].map((x) => <rect key={x} className="bowl__stumps" x={x - 3} y={ground - 0.71 * M} width="6" height={0.71 * M} />)}
        <g key={name}>
          <path className="bowl__path" pathLength={1} d={`M${hand} ${ground - 2.1 * M} Q${(hand + bounce) / 2} ${ground - 2 * M} ${bounce} ${ground - 5} Q${(bounce + stumps) / 2} ${(ground + endY) / 2 - 8} ${stumps} ${endY}`} />
          <circle className="bowl__ball" cx={bounce} cy={ground - 7} r="8" />
        </g>
        <text x={stumps - ((from + to) / 2) * M} y="180">{from} to {to} m</text>
      </svg>
      <p className="bowl__text" role="status"><b>{name}.</b> {text}</p>
      <p>Side view, drawn to scale. Lengths are a coach's guide and shift with pace and pitch.</p>
    </div>
  );
}
