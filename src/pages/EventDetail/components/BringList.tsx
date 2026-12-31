import { ClipboardList, Footprints, GlassWater, IdCard, Shield, Shirt, Users } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Duo from '../../../components/ui/Duo';
import SectionHeading from '../../../components/ui/SectionHeading';
import { bringLines } from '../../../data/events';
import type { SportEvent } from '../../../types';

const icons = { papers: IdCard, shoes: Footprints, water: GlassWater, people: Users, list: ClipboardList, guard: Shield, shirt: Shirt };

/** What to bring and why. Nothing to tick: the one thing to press sends the list to whoever packs the bag. */
export default function BringList({ event }: { event: SportEvent }) {
  const message = [`${event.name}: what to bring`, ...bringLines(event).map((line, i) => `${i + 1}. ${line}`)].join('\n');
  return (
    <Duo photo={event.photos.bag}>
      <SectionHeading title="What to bring">{event.sport === 'cricket' ? 'For the team bag.' : 'Have these with you on the day.'}</SectionHeading>
      <ul className="bring" data-motion="draw">
        {event.bring.map(({ icon, title, text }) => {
          const Icon = icons[icon];
          return <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>;
        })}
      </ul>
      <div className="bring__send">
        <Button href={`https://wa.me/?text=${encodeURIComponent(message)}`}>Send this list on WhatsApp</Button>
        <p>{event.sport === 'cricket' ? 'To your team group, so everyone knows.' : 'To yourself or your parents, for the night before.'}</p>
      </div>
    </Duo>
  );
}
