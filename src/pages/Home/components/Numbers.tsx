import { eventsBySport } from '../../../data/events';
import { rupees } from '../../../utils/format';

/** The two days in four numbers, all taken from the event data. */
export default function Numbers() {
  const [athletics] = eventsBySport('athletics');
  const [cricket] = eventsBySport('cricket');
  const numbers = [
    { value: athletics.disciplines.length, label: 'athletics events' },
    { value: athletics.ageGroups.length, label: 'age groups, boys and girls' },
    { value: cricket.teams, label: 'teams' },
    { value: rupees(cricket.prizes.reduce((sum, { amount }) => sum + amount, 0)), label: 'cricket prize money' },
  ];
  return (
    <section className="section numbers">
      <ul className="wrap" aria-label="The two days in numbers" data-motion="chalk">
        {numbers.map(({ value, label }) => <li key={label}><b>{value}</b><span>{label}</span></li>)}
      </ul>
    </section>
  );
}
