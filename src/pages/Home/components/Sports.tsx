import { useState } from 'react';
import { Link } from 'react-router-dom';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { sportEntryLink } from '../../../data/entry';

const sports = [
  {
    id: 'athletics',
    photo: photos.runners,
    title: 'Two sprints and a jump',
    text: 'For boys and girls from Under 12 to Under 20. You enter for yourself; no club is needed.',
    facts: ['100 m', '200 m', 'Long jump'],
    links: [{ label: 'All about athletics', to: '/athletics' }, { label: 'Register as an athlete', to: sportEntryLink('athletics') }],
  },
  {
    id: 'cricket',
    photo: photos.bowlerRunning,
    title: 'Bring your team',
    text: 'A tournament for local sides. The captain sends one form with the names of the players.',
    facts: ['Local teams', 'Open ground', 'One form'],
    links: [{ label: 'All about cricket', to: '/cricket' }, { label: 'Enter a cricket team', to: sportEntryLink('cricket') }],
  },
];

/** Both sports in one section on a pale ground. One large photograph, wiped across to the sport you point at, tap or reach by keyboard; the words of both are always there. */
export default function Sports() {
  const [picked, setPicked] = useState('athletics');

  return (
    <section className="sports" aria-label="Run, jump, bat or bowl">
      <div className="sports__stage" data-motion="settle">
        {sports.map(({ id, photo }) => (
          <div key={id} className={`sports__photo${id === picked ? ' is-shown' : ''}`} aria-hidden={id !== picked}>
            <Picture photo={photo} sizes="(min-width: 1440px) 98vw, (min-width: 1024px) 142vw, 115vw" />
          </div>
        ))}
      </div>
      <div className="sports__words">
        <SectionHeading title="Run, jump, bat or bowl">Athletics and cricket, with equal weight.</SectionHeading>
        <ul className="sports__list">
          {sports.map(({ id, title, text, facts, links }) => (
            <li
              key={id}
              className={id === picked ? 'is-picked' : undefined}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(id)}
              onFocus={() => setPicked(id)}
            >
              <h3><button type="button" aria-pressed={id === picked} onClick={() => setPicked(id)}>{title}</button></h3>
              <ul className="sports__facts">{facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
              <p>{text}</p>
              <p className="sports__links">{links.map(({ label, to }) => <Link key={to} className="text-link" to={to}>{label}</Link>)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
