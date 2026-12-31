import { useEffect, useRef, useState } from 'react';
import { images } from '../../data/images';
import { silhouettes } from '../drawings/silhouettes';

type Side = 'Heads' | 'Tails';
const plans = {
  'Bat first': 'You bat first. Set a total they cannot reach.',
  'Bowl first': 'You bowl first. Keep them to a small total, then chase it.',
};

/** The toss as captains know it: one calls, the coin lands, the winner chooses. */
export default function CoinToss() {
  const [turns, setTurns] = useState(0); // half turns; an even number shows heads
  const [over, setOver] = useState(false); // the last toss landed on the other side than it started from
  const [call, setCall] = useState<Side | null>(null);
  const [landed, setLanded] = useState<Side | null>(null);
  const [plan, setPlan] = useState<keyof typeof plans | null>(null);
  const [tosses, setTosses] = useState<Side[]>([]);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const flying = call !== null && landed === null;

  const toss = (side: Side) => {
    if (flying) return;
    const heads = Math.random() < 0.5;
    setCall(side);
    setLanded(null);
    setPlan(null);
    const turned = (turns % 2 === 0) !== heads;
    setOver(turned);
    setTurns(turns + (turned ? 9 : 8));
    timer.current = window.setTimeout(() => {
      const side = heads ? 'Heads' : 'Tails';
      setLanded(side);
      setTosses((before) => [...before, side]);
    }, 1200);
  };

  const won = landed !== null && landed === call;
  let news = 'Captain, your call.';
  if (plan) news = plans[plan];
  else if (flying) news = `You called ${call!.toLowerCase()}.`;
  else if (landed) news = `${landed}. ${won ? 'You won the toss: bat or bowl?' : 'The other captain chooses.'}`;

  const heads = tosses.filter((side) => side === 'Heads').length;
  const other = { Heads: 'Tails', Tails: 'Heads' } as const;
  const words = plan === 'Bat first' ? ['Batting', 'Bowling'] : plan ? ['Bowling', 'Batting'] : call ? [call, other[call]] : ['Calls', 'Waits'];
  const captain = (you: boolean) => {
    const { width, height, d } = silhouettes[you ? 'man' : 'woman'];
    const result = landed === null ? '' : won === you ? ' has-won' : ' has-lost';
    return (
      <div className={`toss__captain${you ? '' : ' toss__captain--other'}${result}`}>
        <p>{you ? 'You' : 'Other captain'}<b key={words[you ? 0 : 1]} className="toss__word">{words[you ? 0 : 1]}</b></p>
        <svg viewBox={`0 0 ${width} ${height}`}><path d={d} /></svg>
      </div>
    );
  };
  /** The same two buttons all the way: first the call, then the choice of the winner. */
  const choices = won && !plan ? (['Bat first', 'Bowl first'] as const) : (['Heads', 'Tails'] as const);

  return (
    <div className="toss">
      <div className="toss__scene" aria-hidden="true">
        {captain(true)}
        <div className="toss__stage">
          {/* The key starts the throw again. */}
          <div key={turns} className={`toss__throw${turns ? ' toss__throw--up' : ''}${over ? ' toss__throw--over' : ''}`}>
            <span className={`toss__face${turns % 2 ? '' : ' is-up'}`}><img src={images.logoSmall.src} width={112} height={112} alt="" loading="lazy" /></span>
            <span className={`toss__face toss__face--tails${turns % 2 ? ' is-up' : ''}`}>22</span>
          </div>
          <i key={`shade-${turns}`} className={`toss__shade${turns ? ' toss__shade--up' : ''}`} />
        </div>
        {captain(false)}
      </div>
      <p className="toss__result" role="status">{news}</p>
      <div className="toss__calls">
        {choices.map((one, i) => <button key={i} type="button" aria-disabled={flying} onClick={() => (one === 'Heads' || one === 'Tails' ? toss(one) : setPlan(one))}>{one}</button>)}
      </div>
      <p className="toss__count">
        <span>{tosses.length ? `Heads ${heads}, tails ${tosses.length - heads}` : 'Heads is the emblem, tails is the 22.'}</span>
        <span aria-hidden="true">{tosses.slice(-10).map((side, i) => <i key={tosses.length - Math.min(10, tosses.length) + i} className={side === 'Tails' ? 'is-tails' : undefined} />)}</span>
      </p>
    </div>
  );
}
