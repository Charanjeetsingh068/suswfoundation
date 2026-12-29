import { useMotion } from '../../hooks/useMotion';

const distances = [
  { name: '200 m', metres: 200, note: 'Half a lap. You start on the bend.' },
  { name: '100 m', metres: 100, note: 'The straight, start to finish.' },
  { name: 'Long jump', metres: 8.95, note: "8.95 m: the men's world record, Mike Powell, 1991." },
];

/** The three athletics events drawn to one scale. */
export default function ScaleBars() {
  const ref = useMotion<HTMLOListElement>((gsap, root) => {
    gsap.from(root.querySelectorAll('.scale__line'), {
      scaleX: 0,
      duration: (i: number) => [1.6, 0.8, 0.3][i],
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 75%' },
    });
  });

  return (
    <ol className="scale" ref={ref}>
      {distances.map(({ name, metres, note }) => (
        <li key={name}>
          <span className="scale__name">{name}</span>
          <span className="scale__track" aria-hidden="true">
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
