import { useEffect, useRef, useState } from 'react';
import { images } from '../../data/images';
import Button from '../ui/Button';

/** A coin toss for two captains and one phone. */
export default function CoinToss() {
  const [turns, setTurns] = useState(0); // half turns; an even number shows heads
  const [result, setResult] = useState('');
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toss = () => {
    const heads = Math.random() < 0.5;
    const next = turns + 8 + ((turns % 2 === 0) === heads ? 0 : 1);
    window.clearTimeout(timer.current);
    setResult('');
    setTurns(next);
    timer.current = window.setTimeout(() => setResult(heads ? 'Heads' : 'Tails'), 1200);
  };

  return (
    <div className="toss">
      <div className="toss__stage" aria-hidden="true">
        {/* The angle is data, so it is passed as a CSS variable. */}
        <div className="toss__coin" style={{ '--half-turns': turns } as React.CSSProperties}>
          <span className="toss__face"><img src={images.logoSmall.src} width={112} height={112} alt="" loading="lazy" /></span>
          <span className="toss__face toss__face--tails">22</span>
        </div>
      </div>
      <p className="toss__result" role="status">{result ? `${result}. Bat or bowl?` : ''}</p>
      <Button onClick={toss}>Toss the coin</Button>
    </div>
  );
}
