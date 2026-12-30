import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Stage = 'ready' | 'set' | 'go' | 'done' | 'false' | 'late';
/** Under this, a sprinter must have moved before hearing the gun. */
const LIMIT = 0.1;
const TOP = 0.15;
/** Nobody there: the clock stops by itself, in seconds. */
const GIVE_UP = 5;
/** A second tap this soon after a change is a bounce or a double click, in milliseconds. */
const BOUNCE = 400;

const steps: [Stage, string][] = [['ready', 'Tap Start'], ['set', 'Wait for green'], ['go', 'Tap the green circle, fast']];
const show = (seconds: number) => `${seconds.toFixed(3)} s`;

/** Reaction test on one button; the clock and the bar beside it run until the tap. */
export default function BeatTheGun() {
  const [stage, setStage] = useState<Stage>('ready');
  const [time, setTime] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const [slowest, setSlowest] = useState(0);
  const [tries, setTries] = useState(0);
  const [note, setNote] = useState('Your time will show here.');
  const waiting = useRef<number>();
  const clock = useRef<number>();
  const gun = useRef(0);
  const changed = useRef(-BOUNCE);

  const still = () => {
    window.clearTimeout(waiting.current);
    window.clearInterval(clock.current);
  };
  useEffect(() => still, []);

  const move = (next: Stage, text: string) => {
    still();
    changed.current = performance.now();
    setStage(next);
    setNote(text);
  };
  const fail = (next: 'false' | 'late', text: string) => {
    setTime(null);
    move(next, text);
  };
  const go = () => {
    gun.current = performance.now();
    setStage('go');
    setNote('Tap now.');
    clock.current = window.setInterval(() => {
      const seconds = (performance.now() - gun.current) / 1000;
      if (seconds >= GIVE_UP) fail('late', `No tap in ${GIVE_UP} seconds.`);
      else setTime(seconds);
    }, 30);
  };
  const finish = (seconds: number) => {
    const gap = seconds - TOP;
    const against = gap > 0 ? `${show(gap)} behind a top sprinter.` : 'As fast as a top sprinter.';
    const own = best === null ? '' : seconds < best ? ` New best, ${show(best - seconds)} faster.` : ` ${show(seconds - best)} off your best.`;
    setTime(seconds);
    setBest(best === null ? seconds : Math.min(best, seconds));
    setSlowest(Math.max(slowest, seconds));
    setTries(tries + 1);
    move('done', against + own);
  };
  const tap = () => {
    const now = performance.now();
    if (stage === 'go') {
      const seconds = (now - gun.current) / 1000;
      return seconds < LIMIT ? fail('false', 'False start: faster than 0.100 s is a guess.') : finish(seconds);
    }
    if (now - changed.current < BOUNCE) return;
    if (stage === 'set') return fail('false', 'False start: you tapped before Go.');
    setTime(null);
    move('set', 'Get ready.');
    waiting.current = window.setTimeout(go, 1500 + Math.random() * 2000);
  };

  const words: Record<Stage, [string, string]> = {
    ready: ['Start', 'Tap here'],
    set: ['Wait', 'Do not tap yet'],
    go: ['Go!', 'Tap now'],
    done: ['Again', `Tap for try ${tries + 1}`],
    false: ['Too early', 'Tap to try again'],
    late: ['Too late', 'Tap to try again'],
  };
  const [big, small] = words[stage];
  /** Right-hand end of all bars. It grows only after a slower try, never while the clock runs, so the bar never jumps back. */
  const end = Math.max(1.5, Math.ceil(slowest * 2 + 0.05) / 2);
  const bars: [string, number | null, string][] = [
    ['Top sprinter', TOP, `about ${TOP} s`],
    ['This try', time, time === null ? '–' : show(time)],
    ['Your best', best, best === null ? '–' : show(best)],
  ];

  return (
    <div className={`gun gun--${stage} has-motion`}>
      <ol className="gun__steps" aria-label="How it works">
        {steps.map(([at, text], i) => <li key={at} className="play-step" aria-current={at === stage ? 'step' : undefined}><b>{i + 1}</b>{text}</li>)}
      </ol>
      <button
        className={`gun__pad gun__pad--${stage}`}
        type="button"
        onPointerDown={tap}
        onClick={(e) => { if (e.detail === 0) tap(); /* a screen reader sends only a click */ }}
        onKeyDown={(e) => {
          if (e.key !== ' ' && e.key !== 'Enter') return;
          e.preventDefault();
          if (!e.repeat) tap();
        }}
        onKeyUp={(e) => { if (e.key === ' ') e.preventDefault(); }}
      >
        <b>{big}</b><span>{small}</span>
      </button>
      <div className="gun__times">
        <p className="gun__clock" data-testid="gun-clock">{show(time ?? 0)}</p>
        <p className="gun__result" role="status">{note}</p>
        <ul className="gun__bars" aria-label="Compare">
          {bars.map(([name, seconds, text]) => (
            <li key={name}>
              <span>{name}</span><strong>{text}</strong>
              {/* The time is data, so it is passed as a CSS variable. */}
              <i style={{ '--part': Math.min(1, (seconds ?? 0) / end) } as CSSProperties} />
            </li>
          ))}
        </ul>
        <p className="gun__ends" aria-hidden="true"><span>0 s</span><span>{end} s</span></p>
      </div>
    </div>
  );
}
