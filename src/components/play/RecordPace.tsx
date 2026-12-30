import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Runner from '../drawings/Runner';

/** World records, checked against World Athletics, December 2026. */
const races = {
  '100 m': { metres: 100, men: 9.58, women: 10.49, usual: 15, min: 10, max: 25 },
  '200 m': { metres: 200, men: 19.19, women: 21.34, usual: 32, min: 20, max: 50 },
};
type Distance = keyof typeof races;

/** Slide to your own time: the picture stops at the moment the record holder finishes. */
export default function RecordPace() {
  const [distance, setDistance] = useState<Distance>('100 m');
  const [own, setOwn] = useState(races['100 m'].usual);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearInterval(timer.current), []);

  const { metres, men, women, usual, min, max } = races[distance];
  const running = elapsed !== null;
  const lanes = [
    { name: 'Usain Bolt', who: 'man' as const, seconds: men },
    { name: 'Florence Griffith-Joyner', who: 'woman' as const, seconds: women },
    { name: 'You', who: 'man' as const, seconds: own },
  ].map((lane) => ({ ...lane, at: men / lane.seconds }));
  const behind = metres - Math.round(lanes[2].at * metres);

  const stop = () => {
    window.clearInterval(timer.current);
    setElapsed(null);
  };
  const choose = (next: Distance) => {
    stop();
    setDistance(next);
    setOwn(races[next].usual);
  };
  const run = () => {
    if (running) return stop();
    const gun = performance.now();
    setElapsed(0);
    timer.current = window.setInterval(() => {
      const now = (performance.now() - gun) / 1000;
      if (now >= men) stop();
      else setElapsed(now);
    }, 50);
  };

  return (
    <div className="pace has-motion">
      <ol className="pace__steps" aria-label="How it works">
        <li>
          <p className="play-step"><b>1</b>Choose the distance</p>
          <div className="pace__choice" role="group" aria-label="Distance">
            {(Object.keys(races) as Distance[]).map((key) => (
              <button key={key} type="button" aria-pressed={key === distance} onClick={() => choose(key)}>{key}</button>
            ))}
          </div>
        </li>
        <li className="pace__own">
          <p className="play-step"><b>2</b><label htmlFor="pace-own">Slide to your time</label></p>
          <strong aria-hidden="true">{own.toFixed(1)} s</strong>
          <input id="pace-own" type="range" min={min} max={max} step="0.1" value={own} aria-valuetext={`${own.toFixed(1)} seconds`} onChange={(e) => { stop(); setOwn(Number(e.target.value) || usual); }} />
          <p className="pace__ends" aria-hidden="true"><span>{min} s, fast</span><span>{max} s, easy</span></p>
        </li>
        <li>
          <p className="play-step"><b>3</b>Watch the race</p>
          <div className="pace__run">
            <button className="button button--line" type="button" onClick={run}>{running ? 'Stop' : 'Run the race'}</button>
            <p className="pace__clock" data-testid="pace-clock" aria-hidden="true">{(elapsed ?? men).toFixed(2)} s</p>
          </div>
        </li>
      </ol>
      <p className="pace__gap" role="status"><b>{behind} m</b> <span>behind Usain Bolt when he finishes the {distance.replace(' ', '\u00a0')}.</span></p>
      <ol className={`pace__track pace__track--${running ? 'running' : 'ready'}`} aria-label="Lanes">
        {lanes.map(({ name, who, at }) => (
          <li key={name}>
            <p><b>{name}</b> <strong>{Math.round(at * metres)} m</strong></p>
            {/* Place and time are data, so they are passed as CSS variables. */}
            <div className="pace__mover" aria-hidden="true" style={{ '--at': at, '--seconds': `${men}s` } as CSSProperties}><Runner who={who} /></div>
          </li>
        ))}
      </ol>
      <p className="pace__note">World records: Usain Bolt {men} s (2009), Florence Griffith-Joyner {women} s (1988). Distances are worked out at an even speed.</p>
    </div>
  );
}
