import { useMotion } from '../../hooks/useMotion';

const M = 44; // pixels per metre
const length = 20.12 * M;
const left = (1000 - length) / 2;
const right = left + length;
const mid = 110;
const bowling = (2.64 * M) / 2;
const popping = 1.22 * M;

function End({ x, side }: { x: number; side: 1 | -1 }) {
  const front = x + side * popping;
  return (
    <g>
      <line x1={x} x2={x} y1={mid - bowling} y2={mid + bowling} />
      <line x1={front} x2={front} y1={mid - 96} y2={mid + 96} />
      <line x1={front} x2={front - side * 2.44 * M} y1={mid - bowling} y2={mid - bowling} />
      <line x1={front} x2={front - side * 2.44 * M} y1={mid + bowling} y2={mid + bowling} />
      {[-1, 0, 1].map((stump) => <circle key={stump} cx={x} cy={mid + stump * 14} r={5} />)}
    </g>
  );
}

/** A cricket pitch to scale, seen from above. */
export default function PitchPlan() {
  const ref = useMotion<HTMLElement>((gsap, root) => {
    gsap.from(root.querySelector('.pitch__ball'), {
      x: -(length - 2 * popping),
      duration: 0.9,
      ease: 'power1.in',
      scrollTrigger: { trigger: root, start: 'top 80%' },
    });
  });

  return (
    <figure className="pitch has-motion" ref={ref}>
      <svg viewBox="-50 0 1100 220" role="img" aria-label="Plan of a cricket pitch: 22 yards between the wickets">
        <rect className="pitch__strip" x={left - popping} y={mid - (3.05 * M) / 2} width={length + 2 * popping} height={3.05 * M} />
        <End x={left} side={1} />
        <End x={right} side={-1} />
        <circle className="pitch__ball" cx={right - popping} cy={mid} r={9} />
      </svg>
      <figcaption>22 yards (20.12 m) between the wickets. Drawn to scale.</figcaption>
    </figure>
  );
}
