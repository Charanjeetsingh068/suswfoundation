import { useMotion } from '../../hooks/useMotion';
import Runner from './Runner';

const distances = [
  { name: '200 m', metres: 200, note: 'Half a lap. You start on the bend.' },
  { name: '100 m', metres: 100, note: 'The straight, start to finish.' },
  { name: 'Long jump', metres: 8.95, note: "8.95 m: the men's world record, Mike Powell, 1991." },
];

/** The three athletics events drawn to one scale, with a mark every 10 m. */
export default function ScaleBars() {
  const ref = useMotion<HTMLOListElement>((gsap, root) => {
    root.querySelectorAll('.scale__track').forEach((track, i) => {
      const line = gsap.timeline({ defaults: { duration: [2, 1, 0.3][i], ease: 'none' }, scrollTrigger: { trigger: root, start: 'top 75%' } });
      line.from(track.querySelector('.scale__line'), { scaleX: 0 });
      const runner = track.querySelector<HTMLElement>('.scale__runner');
      if (runner) line.from(runner, { xPercent: -100 }, 0);
    });
  });

  return (
    <ol className="scale" ref={ref}>
      {distances.map(({ name, metres, note }) => (
        <li key={name}>
          <span className="scale__name">{name}</span>
          <span className="scale__track" aria-hidden="true">
            {metres >= 100 && <span className={`scale__runner scale__runner--${metres}`}><Runner who={metres === 200 ? 'woman' : 'man'} /></span>}
            <svg className="scale__line" viewBox="0 0 200 6" preserveAspectRatio="none">
              <rect width={metres} height="6" />
            </svg>
          </span>
          <span className="scale__note">{note}</span>
        </li>
      ))}
    </ol>
  );
}
