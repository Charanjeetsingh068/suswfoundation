import { useMotion } from '../../hooks/useMotion';
import type { Prize } from '../../types';
import { rupees } from '../../utils/format';

/** Podium: each step is as tall as its share of the prize money. */
export default function PrizeSteps({ prizes }: { prizes: Prize[] }) {
  const ref = useMotion<HTMLUListElement>((gsap, root) => {
    gsap.from(root.querySelectorAll('.prizes__step'), {
      scaleY: 0,
      transformOrigin: 'bottom',
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: { trigger: root, start: 'top 80%' },
    });
  });
  const top = Math.max(...prizes.map(({ amount }) => amount));

  return (
    <ul className="prizes" ref={ref}>
      {prizes.map(({ place, amount }) => (
        <li key={place}>
          <strong>{rupees(amount)}</strong>
          <span>{place}</span>
          <svg className="prizes__step" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <rect y={100 - (amount / top) * 100} width="100" height={(amount / top) * 100} />
          </svg>
        </li>
      ))}
    </ul>
  );
}
