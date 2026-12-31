import { Check } from 'lucide-react';
import { useState } from 'react';
import Runner from '../../../components/drawings/Runner';
import Picture from '../../../components/media/Picture';
import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { entryTopic, sportEntryLink } from '../../../data/entry';
import { eventsBySport } from '../../../data/events';
import { useMotion } from '../../../hooks/useMotion';
import type { Sport } from '../../../types';
import { plainLabel } from '../../../utils/message';

const sports: { id: Sport; label: string; hint: string; photo: typeof photos.match; know: string[] }[] = [
  {
    id: 'athletics',
    label: 'Athlete',
    hint: 'You enter for yourself.',
    photo: photos.startLine,
    know: ['100 m, 200 m or long jump', 'Boys and girls, Under 12 to Under 20', 'No club is needed'],
  },
  {
    id: 'cricket',
    label: 'Cricket team',
    hint: 'The captain enters the team.',
    photo: photos.match,
    know: ['The captain sends one form', 'For local teams, on an open ground', 'Players’ names go in the message'],
  },
];

/** A mark on the runner's line. */
const Mark = () => <span className="steps__mark" aria-hidden="true"><Check /></span>;

/** Two photographs to choose from, the chosen one opens wide. Under them the runner passes three marks on a line, and each one is ticked as he goes by. */
export default function HowToEnter() {
  const [picked, setPicked] = useState<Sport>('athletics');
  const [event] = eventsBySport(picked);
  const fields = event ? entryTopic(event).fields.filter(({ optional }) => !optional) : [];
  const { know } = sports.find(({ id }) => id === picked)!;
  const ref = useMotion<HTMLDivElement>((gsap, root) => {
    const line = root.querySelector<HTMLElement>('.steps__line')!;
    const runner = root.querySelector<SVGElement>('.steps__line .runner')!;
    const done = root.querySelector<HTMLElement>('.steps__done')!;
    const items = [...root.querySelectorAll('.steps__step')];
    root.classList.add('steps--live');
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => items.forEach((item, i) => item.classList.toggle('is-reached', progress >= 0.02 + i * 0.36)),
        },
      })
      .fromTo(runner, { x: 0 }, { x: () => line.offsetWidth - runner.getBoundingClientRect().width }, 0)
      .fromTo(done, { scaleX: 0 }, { scaleX: 1 }, 0);
  });

  return (
    <section className="section section--white">
      <div className="wrap">
        <SectionHeading title="How to enter">Three small steps, all from your phone.</SectionHeading>
        <div className="steps__pick" role="group" aria-label="Who is entering?">
          {sports.map(({ id, label, hint, photo }) => (
            <button key={id} type="button" aria-pressed={id === picked} aria-label={label} onClick={() => setPicked(id)}>
              <Picture photo={photo} sizes="(min-width: 768px) 65vw, 60vw" plain />
              <span className="steps__label"><b>{label}</b><small>{hint}</small><i aria-hidden="true"><Check /></i></span>
            </button>
          ))}
        </div>
        <div className="steps" ref={ref}>
          <div className="steps__line" aria-hidden="true"><span className="steps__done" /><Runner who="man" /></div>
          <ol>
            <li className="steps__step">
              <Mark />
              <h3>Choose</h3>
              <p>Pick one above: yourself, or your team.</p>
              <ul className="steps__rows">{know.map((line) => <li key={line}>{line}</li>)}</ul>
            </li>
            <li className="steps__step">
              <Mark />
              <h3>Fill in</h3>
              <p>One short form on the page of the event. Keep these ready:</p>
              <ul className="steps__rows steps__rows--two">{['Your name', 'Mobile number', ...fields.map(({ label }) => plainLabel(label))].map((label) => <li key={label}>{label}</li>)}</ul>
            </li>
            <li className="steps__step">
              <Mark />
              <h3>Send</h3>
              <p>The form writes the message. You send it, and we reply to confirm.</p>
              <ul className="steps__rows"><li>From your own WhatsApp or email</li></ul>
              <Button look="cta" to={sportEntryLink(picked)}>Start your entry</Button>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
