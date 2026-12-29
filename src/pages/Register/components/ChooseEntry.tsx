import { Link } from 'react-router-dom';

const entries = [
  { as: 'athlete', title: 'I am an athlete', text: '100 m, 200 m or long jump. Boys and girls, Under 12 to Under 20.', when: '26 December' },
  { as: 'team', title: 'I have a cricket team', text: 'One form for the whole team, filled in by the captain.', when: '27 December' },
];

export default function ChooseEntry() {
  return (
    <>
      <h2>Who is entering?</h2>
      <ul className="choose" data-motion="start">
        {entries.map(({ as, title, text, when }) => (
          <li key={as}>
            <h3><Link to={`/register?as=${as}`}>{title}</Link></h3>
            <p>{text}</p>
            <p><b>{when}</b></p>
          </li>
        ))}
      </ul>
    </>
  );
}
