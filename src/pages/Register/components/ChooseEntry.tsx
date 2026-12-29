import { Link } from 'react-router-dom';
import Ball from '../../../components/drawings/Ball';
import Runner from '../../../components/drawings/Runner';
import { contactLink } from '../../../data/topics';

const entries = [
  { as: 'athlete', to: contactLink('athletics'), title: 'I am an athlete', text: 'Boys and girls, Under 12 to Under 20. No club or school team needed.', needs: 'name and age group, the event you want to enter, a mobile number we can reach', art: <Runner who="woman" echoes={2} /> },
  { as: 'team', to: contactLink('cricket'), title: 'I have a cricket team', text: 'The captain writes once for the whole team.', needs: 'team name, village or city, the captain’s name and mobile number', art: <Ball /> },
];

export default function ChooseEntry() {
  return (
    <>
      <h2>Who is entering?</h2>
      <ul className="choose" data-motion="start">
        {entries.map(({ as, to, title, text, needs, art }) => (
          <li key={as} className={`choose__${as}`}>
            <h3><Link to={to}>{title}</Link></h3>
            <p>{text}</p>
            <p className="choose__needs"><b>Keep ready:</b> {needs}.</p>
            <div className="choose__art">{art}</div>
          </li>
        ))}
      </ul>
    </>
  );
}
