import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { silhouettes } from '../drawings/silhouettes';

const M = 44; // pixels per metre
const ground = 170;
const stumps = 960; // batter's end
const metres = 18.9; // from the hand over the popping crease to the batter's stumps
const hand = stumps - metres * M;

/** Metres from the batter's stumps, in the order they lie on the ground. `at` is where this ball pitches, `high` its height at the stumps. */
const lengths = [
  { name: 'Short', from: 8, to: 12, at: 10, high: 1.3, text: 'Lands 8 to 12 m from the stumps. It climbs over the stumps towards the chest.' },
  { name: 'Good length', from: 6, to: 8, at: 7, high: 0.72, text: 'About 6 to 8 m from the stumps. The batter cannot tell whether to go forward or back.' },
  { name: 'Full', from: 2, to: 6, at: 4, high: 0.4, text: 'About 2 to 6 m from the stumps. Time to swing, and time for the batter to drive.' },
  { name: 'Yorker', from: 0, to: 2, at: 1.2, high: 0.15, text: "Pitches at the batter's feet, on the popping crease. Hard to get under." },
];
const paces = [{ name: 'Slow', speed: 80 }, { name: 'Medium', speed: 110 }, { name: 'Fast', speed: 135 }];

/** The pitch from the side, to scale. Choose length and pace: the ball comes down in real time beside a running clock. */
export default function BowlLength() {
  const [picked, setPicked] = useState(1);
  const [pace, setPace] = useState(1);
  const [ball, setBall] = useState(0); // counts the balls, so the same one can be bowled again
  const [now, setNow] = useState<number | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearInterval(timer.current), []);

  const { name, at, high, text } = lengths[picked];
  const seconds = metres / (paces[pace].speed / 3.6);
  const bounce = stumps - at * M;
  const endY = ground - high * M;
  const path = `M${hand} ${ground - 2.1 * M} Q${(hand + bounce) / 2} ${ground - 2 * M} ${bounce} ${ground - 6} Q${(bounce + stumps) / 2} ${(ground + endY) / 2 - 8} ${stumps} ${endY}`;

  const bowl = (next: { picked?: number; pace?: number }) => {
    const to = next.pace ?? pace;
    const time = metres / (paces[to].speed / 3.6);
    setPicked(next.picked ?? picked);
    setPace(to);
    setBall(ball + 1);
    setNow(0);
    window.clearInterval(timer.current);
    const start = performance.now();
    timer.current = window.setInterval(() => {
      const gone = (performance.now() - start) / 1000;
      if (gone >= time) window.clearInterval(timer.current);
      setNow(gone >= time ? null : gone);
    }, 30);
  };
  const bowler = 1.8 * M;
  const { height, d } = silhouettes.man;

  return (
    <div className="bowl has-motion">
      <div className="bowl__scene">
        <div className="bowl__read">
          <p className="bowl__clock" data-testid="bowl-clock">{(now ?? seconds).toFixed(2)} s</p>
          <p>from the hand to the stumps</p>
        </div>
        {/* The time is data, so it is passed as a CSS variable. */}
        <svg className="bowl__view" viewBox="20 -14 1000 252" aria-hidden="true" style={{ '--seconds': `${seconds.toFixed(3)}s` } as CSSProperties}>
          <rect className="bowl__strip" x="-1000" y={ground} width="3000" height="24" />
          {lengths.map(({ name: zone, from, to }, i) => (
            <g key={zone} className={`bowl__zone${i === picked ? ' is-on' : ''}`}>
              <rect x={stumps - to * M + 1.5} y={ground} width={(to - from) * M - 3} height="24" />
              <text x={stumps - ((from + to) / 2) * M} y={ground + 32}>{zone}</text>
            </g>
          ))}
          <line className="bowl__ground" x1="-1000" x2="2000" y1={ground} y2={ground} />
          {[stumps - 20.12 * M, stumps].map((x) => <path key={x} className="bowl__stumps" d={`M${x - 5} ${ground}v${-0.71 * M}M${x} ${ground}v${-0.71 * M}M${x + 5} ${ground}v${-0.71 * M}M${x - 8} ${ground - 0.71 * M - 2}h16`} />)}
          <path className="bowl__man" d={d} transform={`translate(${hand - 34} ${ground - bowler}) scale(${(bowler / height).toFixed(4)})`} />
          <g key={ball}>
            <path className="bowl__path" pathLength={1} d={path} />
            <circle className="bowl__ball" cx={bounce} cy={ground - 6} r="5" />
            {/* The way it flies is data. */}
            <circle className="bowl__fly" r="8" style={{ offsetPath: `path("${path}")` }} />
          </g>
          <path className="bowl__measure" d={`M${stumps - 20.12 * M} 224v12M${stumps - 20.12 * M} 230H${stumps}M${stumps} 224v12`} />
          <text className="bowl__yards" x={stumps - 14.6 * M} y="203">22 yards, 20.12 m</text>
        </svg>
      </div>
      <div className="bowl__desk">
        <div className="bowl__group" role="group" aria-label="Where it pitches">
          <p aria-hidden="true">Where it pitches</p>
          {lengths.map((one, i) => <button key={one.name} type="button" aria-pressed={i === picked} onClick={() => bowl({ picked: i })}><b>{one.name}</b> <span>{one.from} to {one.to} m</span></button>)}
        </div>
        <div className="bowl__group" role="group" aria-label="How fast">
          <p aria-hidden="true">How fast</p>
          {paces.map((one, i) => <button key={one.name} type="button" aria-pressed={i === pace} onClick={() => bowl({ pace: i })}><b>{one.name}</b> <span>{one.speed} km/h</span></button>)}
        </div>
        <button className="button button--cta" type="button" onClick={() => bowl({})}>{ball ? 'Bowl again' : 'Bowl'}</button>
      </div>
      <p className="bowl__text" role="status"><b>{name}.</b> {text}</p>
      <p className="bowl__note">Drawn to scale. The time is worked out at an even speed. Lengths are a coach’s guide and shift with pace and pitch.</p>
    </div>
  );
}
