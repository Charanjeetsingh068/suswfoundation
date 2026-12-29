import { useMotion } from '../../hooks/useMotion';
import Runner from './Runner';

const steps = [
  { title: 'Choose', text: 'Athlete or cricket team.' },
  { title: 'Fill in', text: 'One short form on the Contact page. It writes the message for you.' },
  { title: 'Send', text: 'Send it from your own WhatsApp or email. We reply to confirm.' },
];

/** Registration as a race: the runner passes the three steps as the page scrolls. */
export default function Relay() {
  const ref = useMotion<HTMLDivElement>((gsap, root) => {
    const lane = root.querySelector<HTMLElement>('.relay__lane');
    const runner = root.querySelector<SVGElement>('.relay__runner');
    if (!lane || !runner) return;
    const items = [...root.querySelectorAll('li')];
    gsap.fromTo(
      runner,
      { x: 0 },
      {
        x: () => lane.offsetWidth - runner.getBoundingClientRect().width,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top 85%',
          end: 'top 20%',
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => items.forEach((item, i) => item.classList.toggle('is-passed', progress >= i * 0.45)),
        },
      },
    );
  });

  return (
    <div className="relay" ref={ref}>
      <div className="relay__lane" aria-hidden="true"><Runner who="man" echoes={2} className="relay__runner" /></div>
      <ol>
        {steps.map(({ title, text }, i) => (
          <li key={title}><b aria-hidden="true">{i + 1}</b><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </div>
  );
}
