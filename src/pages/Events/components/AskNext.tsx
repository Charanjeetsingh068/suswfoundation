import { useState } from 'react';
import Button from '../../../components/ui/Button';
import Duo from '../../../components/ui/Duo';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { site } from '../../../data/site';
import { useToday } from '../../../hooks/useToday';
import type { SportEvent } from '../../../types';
import { openEvents } from '../../../utils/events';
import { whatsappLink } from '../../../utils/whatsapp';

/** The dates are not on the site: choose an event and the question to us writes itself. */
export default function AskNext({ events }: { events: SportEvent[] }) {
  const [name, setName] = useState('');
  const open = openEvents(events, useToday());
  const message = `Hello, when is the next ${name || 'event'}? Please send me the date, the ground and the reporting time.`;
  const link = whatsappLink(site.whatsapp, message);

  return (
    <Duo photo={photos.stand} flip>
      <SectionHeading title="When is the next one?">Choose an event. Your question is written for you, and we answer with the date, the ground and the reporting time.</SectionHeading>
      <fieldset className="picks">
        <legend>Ask about</legend>
        {['', ...open.map((event) => event.name)].map((option) => (
          <label key={option}><input type="radio" name="ask-next" checked={option === name} onChange={() => setName(option)} /><span>{option || 'Any event'}</span></label>
        ))}
      </fieldset>
      <div className="bubble" role="group" aria-label="Your message"><p key={name}>{message}</p></div>
      {link && <div className="actions"><Button href={link}>Ask on WhatsApp</Button></div>}
    </Duo>
  );
}
