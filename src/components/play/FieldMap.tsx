import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';
import { silhouettes } from '../drawings/silhouettes';

/** Metres: `off` towards the off side, `down` from the batter's stumps towards the bowler. */
interface Spot { off: number; down: number }

/** Every fielder with the ball that comes to them. `at` is where they stop it. */
const fielders: { name: string; home: Spot; at: Spot; text: string }[] = [
  { name: 'Keeper', home: { off: 0, down: -21 }, at: { off: 0, down: -19 }, text: 'Waits behind the stumps in gloves and pads and takes what the batter misses.' },
  { name: 'Slip', home: { off: 12.5, down: -18 }, at: { off: 10.5, down: -16.5 }, text: 'Beside the keeper, for the thin edge off the outside of the bat.' },
  { name: 'Gully', home: { off: 22.5, down: -10 }, at: { off: 25.5, down: -13 }, text: 'Wider than slip, for the thick edge that flies square.' },
  { name: 'Point', home: { off: 35, down: -4 }, at: { off: 39, down: -6 }, text: 'Level with the batter on the off side. The cut shot comes here.' },
  { name: 'Cover', home: { off: 30, down: 21 }, at: { off: 35, down: 25 }, text: 'Between point and mid-off. Stops the cover drive.' },
  { name: 'Mid-off', home: { off: 14, down: 37 }, at: { off: 18, down: 40 }, text: 'Straight, on the off side, near the bowler. Saves the single from an off drive.' },
  { name: 'Bowler', home: { off: 2.5, down: 27 }, at: { off: 5.5, down: 29 }, text: 'Bowls, then turns fielder and stops the straight drive.' },
  { name: 'Mid-on', home: { off: -14, down: 37 }, at: { off: -18, down: 40 }, text: 'The same place as mid-off, on the leg side. Stops the on drive and backs up the throws.' },
  { name: 'Midwicket', home: { off: -30, down: 21 }, at: { off: -35, down: 24 }, text: 'Between mid-on and square leg. The flick off the legs comes here.' },
  { name: 'Square leg', home: { off: -36, down: -4 }, at: { off: -40, down: -3 }, text: 'Level with the batter on the leg side, close to the second umpire. Waits for the pull.' },
  { name: 'Fine leg', home: { off: -24, down: -31 }, at: { off: -29, down: -28 }, text: 'Deep behind the batter. Stops the glance before it reaches the boundary.' },
];
/** The order the button bowls them in: the best known shot first, then round the ground. */
const order = [4, 9, 1, 7, 3, 0, 8, 2, 6, 10, 5];

const rope = 56;
const middle = 10.06; // from the stumps to the middle of the pitch
const eye = 260; // how far the viewer stands from the middle; nearer things are drawn larger
const wide = { w: 1200, h: 572, cx: 600, cy: 252, scale: 9, tilt: 0.48, man: 66, crown: 25 };
const upright = { w: 600, h: 548, cx: 300, cy: 236, scale: 4.7, tilt: 0.9, man: 44, crown: 13 };

/** The whole ground from behind the bowler. Choose a fielder, or let the button choose: the ball is bowled, hit there, and that fielder runs to stop it. */
export default function FieldMap() {
  const [view, setView] = useState(wide);
  const [who, setWho] = useState<number | null>(null);
  const [phase, setPhase] = useState<'ready' | 'bowled' | 'hit'>('ready');
  const [met, setMet] = useState<number[]>([]);
  const timers = useRef<number[]>([]);
  const busy = who !== null && phase !== 'hit';
  const done = met.length === fielders.length;

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 639px)');
    const choose = () => setView(phone.matches ? upright : wide);
    choose();
    phone.addEventListener?.('change', choose);
    return () => {
      phone.removeEventListener?.('change', choose);
      timers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const { w, h, cx, cy, scale, tilt, man, crown } = view;
  const project = ({ off, down }: Spot) => {
    const deep = down - middle;
    const near = eye / (eye - deep);
    // From behind the bowler, a right-hander's off side is on the left.
    return { x: cx - off * scale * near, y: cy + deep * scale * tilt * near, near };
  };
  const shape = (spots: Spot[]) => spots.map((spot) => { const { x, y } = project(spot); return `${x.toFixed(1)},${y.toFixed(1)}`; }).join(' ');
  const round = (radius: number, angle: number) => ({ off: radius * Math.cos(angle), down: middle + radius * Math.sin(angle) });
  const ring = (radius: number) => shape(Array.from({ length: 120 }, (_, i) => round(radius, (i * Math.PI) / 60)));
  const band = (from: number, to: number, half: number) => shape([{ off: -half, down: from }, { off: half, down: from }, { off: half, down: to }, { off: -half, down: to }]);
  /** Tree tops round the far side of the rope, uneven but always the same. */
  const trees = (count: number, radius: number, size: number) => Array.from({ length: count + 1 }, (_, i) => {
    const { x, y, near } = project(round(radius, Math.PI * (0.98 + (1.04 * i) / count)));
    const r = size * near * (0.8 + ((i * 7) % 5) * 0.11);
    return `M${(x - r).toFixed(1)} ${(y - r * 0.4).toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }).join('');

  const send = (next: number) => {
    if (busy) return;
    setWho(next);
    setPhase('ready');
    timers.current = [
      window.setTimeout(() => setPhase('bowled'), 60),
      window.setTimeout(() => {
        setPhase('hit');
        setMet((seen) => (seen.includes(next) ? seen : [...seen, next]));
      }, 560),
    ];
  };
  const bowl = () => {
    if (busy) return;
    if (done) {
      setMet([]);
      setWho(null);
      setPhase('ready');
    } else send(order.find((one) => !met.includes(one))!);
  };
  /** Fingers are wider than fielders, so a tap goes to the nearest one. */
  const tap = (event: MouseEvent<SVGSVGElement>) => {
    const name = (event.target as Element).closest<SVGElement>('[data-place]')?.dataset.place;
    if (name) return send(fielders.findIndex((one) => one.name === name));
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * w;
    const y = ((event.clientY - box.top) / box.height) * h;
    const gaps = fielders.map(({ home }) => { const spot = project(home); return Math.hypot(spot.x - x, spot.y - man * 0.3 - y); });
    send(gaps.indexOf(Math.min(...gaps)));
  };
  const press = (event: KeyboardEvent, i: number) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    send(i);
  };

  const place = ({ x, y, near }: { x: number; y: number; near: number }) => ({ '--x': `${x.toFixed(1)}px`, '--y': `${y.toFixed(1)}px`, '--near': near.toFixed(3) }) as CSSProperties;
  const figure = (runner: keyof typeof silhouettes, toRight: boolean) => {
    const { width, height, d } = silhouettes[runner];
    const small = man / height;
    return <path d={d} transform={`scale(${(small * (toRight ? 1 : -1)).toFixed(4)} ${small.toFixed(4)}) translate(${-width / 2} ${-height})`} />;
  };
  const batter = project({ off: -4, down: 1.6 });
  const bat = project({ off: -0.5, down: 1.6 });
  const picked = who === null ? null : fielders[who];
  const ballAt = picked && phase === 'hit' ? project(picked.at) : picked && phase === 'bowled' ? bat : project({ off: 1, down: 23 });

  return (
    <div className="eleven" data-motion="spread">
      <svg className="eleven__ground" viewBox={`0 0 ${w} ${h}`} role="group" aria-label="The ground" onClick={tap}>
        <path className="eleven__trees" d={trees(46, 61.5, crown)} />
        <path className="eleven__trees eleven__trees--near" d={trees(120, 57.6, crown * 0.5)} />
        <clipPath id="eleven-rope"><polygon points={ring(rope)} /></clipPath>
        <polygon className="eleven__grass" points={ring(rope)} />
        <g clipPath="url(#eleven-rope)">{[0, 1, 2, 3, 4, 5, 6].map((i) => <polygon key={i} className="eleven__mown" points={band(middle - rope + i * 16, middle - rope + 8 + i * 16, 70)} />)}</g>
        <polygon className="eleven__ring" points={ring(27.4)} />
        <polygon className="eleven__rope" points={ring(rope)} />
        <polygon className="eleven__pitch" points={band(-1.5, 21.6, 1.8)} />
        {['Off side', 'Leg side'].map((word, i) => { const { x, y } = project({ off: i ? -31 : 31, down: 47 }); return <text key={word} className="eleven__half" x={x} y={y}>{word}</text>; })}
        {[0, 20.12].map((end) => { const { x, y, near } = project({ off: 0, down: end }); return <path key={end} className="eleven__stumps" d={[-1, 0, 1].map((i) => `M${x + i * 4 * near} ${y}v${-man * 0.42 * near}`).join('')} />; })}
        {picked && phase === 'hit' && <line key={picked.name} className="eleven__trail" pathLength={1} x1={bat.x} y1={bat.y - 4} x2={ballAt.x} y2={ballAt.y - 4} />}
        <g className="eleven__batters">
          <g style={place(batter)}>{figure('woman', false)}<text x={man * 0.5} y={-man * 0.35}>Batter</text></g>
          <g style={place(project({ off: -5, down: 19 }))}>{figure('man', false)}</g>
        </g>
        {fielders.map(({ name, home, at }, i) => {
          const runs = who === i && phase === 'hit';
          const spot = project(runs ? at : home);
          return (
            <g key={name} data-place={name} className={`eleven__man${runs ? ' is-picked' : ''}${met.includes(i) ? ' is-met' : ''}`} role="button" tabIndex={0} aria-label={name} style={place(spot)} onKeyDown={(event) => press(event, i)}>
              <ellipse className="eleven__shade" rx={man * 0.4} ry={man * 0.09} />
              <g>{figure(i % 2 ? 'woman' : 'man', runs ? at.off < home.off : home.off > 0)}</g>
              <text y={name === 'Slip' ? -man - 8 : undefined}>{name}</text>
            </g>
          );
        })}
        <circle className={`eleven__ball eleven__ball--${who === null ? 'ready' : phase}`} r="8" style={place({ ...ballAt, y: ballAt.y - 5 })} />
      </svg>
      <div className="eleven__told">
        <p className="eleven__text" role="status"><b>{picked ? picked.name : 'Who stops it?'}</b> {picked ? picked.text : 'Tap any fielder and the ball goes there. Or bowl, and see who has to run.'}</p>
        <button className="button button--line" type="button" aria-disabled={busy} onClick={bowl}>{done && !busy ? 'Start again' : picked ? 'Next ball' : 'Bowl a ball'}</button>
        <div className="eleven__met">
          <p>{done ? 'All eleven met' : `${met.length} of 11 met`}</p>
          <div aria-hidden="true">{fielders.map(({ name }, i) => <i key={name} className={i < met.length ? 'is-met' : undefined} />)}</div>
        </div>
        <p className="eleven__note">Seen from behind the bowler, with a right-handed batter. For a left-hander the two sides change over.</p>
      </div>
    </div>
  );
}
