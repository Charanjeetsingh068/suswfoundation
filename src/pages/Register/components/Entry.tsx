import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Facts from '../../../components/ui/Facts';
import MessageForm from '../../../components/ui/MessageForm';
import PhotoPicker, { type PhotoChoice } from '../../../components/ui/PhotoPicker';
import SectionHeading from '../../../components/ui/SectionHeading';
import { events } from '../../../data/events';
import { photos } from '../../../data/photos';
import { topics } from '../../../data/topics';
import { useToday } from '../../../hooks/useToday';
import type { Sport } from '../../../types';
import { openEvents, whoCanEnter } from '../../../utils/events';

const sports: PhotoChoice<Sport>[] = [
  { id: 'athletics', label: 'Athlete', hint: 'You enter for yourself.', photo: photos.longJump },
  { id: 'cricket', label: 'Cricket team', hint: 'The captain enters the team.', photo: photos.captain },
];

/** Choose who is entering, by photograph or in the list of the form. The facts of the chosen event stand beside the form. */
export default function Entry() {
  const [params] = useSearchParams();
  const asked = params.get('for');
  const [sport, setSport] = useState<Sport>('athletics');
  const [slug, setSlug] = useState('');
  const open = openEvents(events, useToday());
  const event = open.find((one) => one.slug === slug && one.sport === sport) ?? open.find((one) => one.sport === sport);

  // Read after the first paint: the ready-made HTML does not know the address's ?for=, an event or a sport.
  useEffect(() => {
    const found = events.find((one) => one.slug === asked || one.sport === asked);
    if (!found) return;
    setSport(found.sport);
    setSlug(found.slug);
  }, [asked]);

  return (
    <section className="section section--white" id="entry">
      <div className="wrap">
        <SectionHeading title="Who is entering?">Choose one and leave your name and number. We talk through the rest with you.</SectionHeading>
        <PhotoPicker legend="Who is entering?" choices={sports} picked={sport} onPick={setSport} look="low" />
        {event ? (
          <div className="form-split form-split--facts">
            <div className="brief">
              <h3>{event.name}</h3>
              <Facts
                rows={[
                  ['Who can enter', whoCanEnter(event)],
                  event.disciplines.length ? ['Events', event.disciplines.join(', ')] : ['Who sends it', 'The captain, once, for the whole team'],
                  ['Ground', event.venue],
                  ['Bring', sport === 'cricket' ? 'Your own playing gear' : 'Your own running shoes'],
                ]}
              />
              <p>We reply with the date and the reporting time. You are registered only after our reply.</p>
            </div>
            <MessageForm
              page="Register"
              topics={topics.filter(({ id }) => open.some((one) => one.slug === id))}
              topic={topics.find(({ id }) => id === event.slug)!}
              onTopic={({ id }) => {
                setSlug(id);
                setSport(events.find((one) => one.slug === id)!.sport);
              }}
            />
          </div>
        ) : <p className="after">No event is open for entries here now. <Link className="text-link" to="/events">See all events</Link></p>}
      </div>
    </section>
  );
}
