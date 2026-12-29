import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Runner from '../drawings/Runner';

/** World records, checked against World Athletics, December 2026. */
const records = {
  '100 m': [
    { name: 'Usain Bolt', note: "men's record, 2009", seconds: 9.58 },
    { name: 'Florence Griffith-Joyner', note: "women's record, 1988", seconds: 10.49 },
  ],
  '200 m': [
    { name: 'Usain Bolt', note: "men's record, 2009", seconds: 19.19 },
    { name: 'Florence Griffith-Joyner', note: "women's record, 1988", seconds: 21.34 },
  ],
};
type Distance = keyof typeof records;
const usual: Record<Distance, number> = { '100 m': 15, '200 m': 32 };
const limits: Record<Distance, [number, number]> = { '100 m': [9.58, 40], '200 m': [19.19, 80] };

/** The records run in real time beside the visitor's own time. */
export default function RecordPace() {
  const [distance, setDistance] = useState<Distance>('100 m');
  const [own, setOwn] = useState('15');
  const [elapsed, setElapsed] = useState(0);
  const [stage, setStage] = useState<'ready' | 'running' | 'done'>('ready');
  const timer = useRef<number>();
  useEffect(() => () => window.clearInterval(timer.current), []);

  const [fastest, slowest] = limits[distance];
  const typed = Number(own) || usual[distance];
  const mine = Math.min(slowest, Math.max(fastest, typed));
  const lanes = [...records[distance], { name: 'You', note: 'your own time', seconds: mine }];
  const last = Math.max(...lanes.map(({ seconds }) => seconds));

  const reset = () => {
    window.clearInterval(timer.current);
    setStage('ready');
    setElapsed(0);
  };
  const choose = (next: Distance) => {
    reset();
    setDistance(next);
    setOwn(String(usual[next]));
  };
  const start = () => {
    if (stage !== 'ready') return reset();
    setStage('running');
    const gun = performance.now();
    timer.current = window.setInterval(() => {
      const now = (performance.now() - gun) / 1000;
      setElapsed(Math.min(now, last));
      if (now >= last) {
        window.clearInterval(timer.current);
        setStage('done');
      }
    }, 50);
  };

  return (
    <div className="pace has-motion">
      <div className="pace__controls">
        <div className="filter" role="group" aria-label="Distance">
          {(Object.keys(records) as Distance[]).map((key) => (
            <button key={key} type="button" aria-pressed={key === distance} onClick={() => choose(key)}>{key}</button>
          ))}
        </div>
        <label className="pace__own">
          Your time in seconds
          <input type="number" inputMode="decimal" step="0.1" min={fastest} max={slowest} value={own} onChange={(e) => { reset(); setOwn(e.target.value); }} />
        </label>
        <p className="pace__clock" data-testid="pace-clock" aria-hidden="true">{elapsed.toFixed(2)}</p>
      </div>
      <ol className={`pace__track pace__track--${stage}`} aria-label="Lanes">
        {lanes.map(({ name, note, seconds }) => (
          <li key={name}>
            <p><b>{name}</b> <span>{note}</span></p>
            <div className="pace__lane" aria-hidden="true">
              {/* The time is data, so it is passed as a CSS variable. */}
              <div className="pace__mover" style={{ '--seconds': `${seconds}s` } as CSSProperties}><Runner who={name.startsWith('F') ? 'woman' : 'man'} /></div>
            </div>
            <strong>{seconds.toFixed(2)} s</strong>
          </li>
        ))}
      </ol>
      <div className="pace__foot">
        <button className="button button--line-light" type="button" onClick={start}>{stage === 'ready' ? 'Start the race' : stage === 'running' ? 'Stop' : 'Race again'}</button>
        <p role="status">{stage === 'done' && `You finish ${(mine - lanes[0].seconds).toFixed(2)} s behind the men's record.`}</p>
      </div>
    </div>
  );
}
