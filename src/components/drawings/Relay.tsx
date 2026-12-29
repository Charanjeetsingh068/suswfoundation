import { useMotion } from '../../hooks/useMotion';
import Runner from './Runner';

const steps = [
  { title: 'Choose', text: 'Athlete or cricket team.' },
  { title: 'Fill in', text: 'Two short pages. Going back never loses what you typed.' },
  { title: 'Send', text: 'Check your details and send them to us on WhatsApp. We reply to confirm.' },
];

/** Registration as a race: the runner passes the three steps as the page scrolls. */
export default function Relay() {
  const ref = useMotion<HTMLDivElement>((gsap, root) => {
    const lane = root.querySelector<HTMLElement>('.relay__lane');
    const runner = root.querySelector<SVGElement>('.relay__runner');
    if (!lane || !runner) return;
    gsap.fromTo(
      runner,
      { x: 0 },
      {
        x: () => lane.offsetWidth - runner.getBoundingClientRect().width,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top 85%', end: 'top 20%', scrub: 0.4, invalidateOnRefresh: true },
      },
    );
  });

  return (
    <div className="relay" ref={ref}>
      <div className="relay__lane" aria-hidden="true"><Runner who="man" echoes={2} className="relay__runner" /></div>
      <ol>
        {steps.map(({ title, text }) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </div>
  );
}
