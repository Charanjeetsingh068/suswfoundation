import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Stage = 'ready' | 'set' | 'go' | 'done' | 'false';
/** Under this, a sprinter must have moved before hearing the gun. */
const LIMIT = 0.1;
/** Right-hand end of the scale under the pad, in seconds. */
const SCALE = 0.5;

const words: Record<Stage, string> = {
  ready: 'On your marks. Tap to start.',
  set: 'Set…',
  go: 'Go!',
  done: 'Run again',
  false: 'Back to the blocks',
};

/** Reaction test: tap when the gun goes. */
export default function BeatTheGun() {
  const [stage, setStage] = useState<Stage>('ready');
  const [time, setTime] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const timer = useRef<number>();
  const gun = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tap = () => {
    if (stage === 'set') {
      window.clearTimeout(timer.current);
      setStage('false');
    } else if (stage === 'go') {
      const seconds = (performance.now() - gun.current) / 1000;
      if (seconds < LIMIT) return setStage('false');
      setTime(seconds);
      setBest(best === null ? seconds : Math.min(best, seconds));
      setStage('done');
    } else {
      setStage('set');
      timer.current = window.setTimeout(() => {
        gun.current = performance.now();
        setStage('go');
      }, 1500 + Math.random() * 2000);
    }
  };

  return (
    <div className="gun">
      <button
        className={`gun__pad gun__pad--${stage}`}
        type="button"
        onPointerDown={tap}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            e.preventDefault();
            tap();
          }
        }}
      >
        {words[stage]}
      </button>
      <div className="gun__scale" aria-hidden="true">
        <span className="gun__early">Too early</span>
        <span className="gun__top">Top sprinters: about 0.15</span>
        {/* The time is data, so it is passed as a CSS variable. */}
        {stage === 'done' && <i style={{ '--at': `${Math.min(1, time / SCALE) * 100}%` } as CSSProperties} />}
      </div>
      <p className="gun__result" role="status">
        {stage === 'done' && <><b>{time.toFixed(3)} s</b> to react.</>}
        {stage === 'false' && <><b>False start.</b> Wait for the gun.</>}
      </p>
      {best !== null && <p>Your best: {best.toFixed(3)} s</p>}
    </div>
  );
}
