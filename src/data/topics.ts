import { events } from './events';

export interface Topic {
  id: string;
  label: string;
  /** Its heading in the list. */
  group: 'Enter an event' | 'Support us' | 'Ask us';
  /** First line of the message we receive. */
  opening: string;
  /** What to write, above the message. */
  note?: string;
}

const underAge = 'For a player under 18, a parent or guardian should fill this in. Please do not send Aadhaar or other documents.';

/** Everything people can write to us about. Contact offers all of it, Register the events, Get involved the two ways to support; no other page has a form, only a button to one of these: contactLink(id), entryLink(event), offerLink(id) (owner, 2027-01-01). An open event in events.ts is in the list by itself. */
export const topics: Topic[] = [
  ...events.filter(({ status }) => status !== 'completed').map(({ slug, name, sport }): Topic => (sport === 'cricket'
    ? { id: slug, label: `Enter a team: ${name}`, group: 'Enter an event', opening: `I want to enter a team in the ${name}.`, note: 'Tell us the team name and your village or city.' }
    : { id: slug, label: `Enter: ${name}`, group: 'Enter an event', opening: `I want to enter the ${name}.`, note: `Tell us the age group, the event and your village or city. ${underAge}` })),
  { id: 'sponsor', label: 'Sponsor an event', group: 'Support us', opening: 'I want to sponsor an event.', note: 'Your name can go on the whole event, on the boundary boards or on one match. This is an offer, not a payment.' },
  { id: 'give', label: 'Help a player', group: 'Support us', opening: 'I want to help a player.', note: 'For example with coaching, travel or care after an injury. This is an offer, not a payment.' },
  { id: 'other', label: 'General question', group: 'Ask us', opening: 'I have a question for the foundation.' },
  { id: 'match', label: 'Date, ground or result of an event', group: 'Ask us', opening: 'I have a question about an event.' },
  { id: 'ground', label: 'Book a ground', group: 'Ask us', opening: 'I want to ask about booking a ground.', note: 'Tell us the sport and the day. This is an enquiry, not a booking.' },
  { id: 'support', label: 'I need help for a player', group: 'Ask us', opening: 'I need help for a player.', note: underAge },
  { id: 'coaching', label: 'Coaching and camps', group: 'Ask us', opening: 'I want to ask about coaching.', note: underAge },
  { id: 'education', label: 'Education', group: 'Ask us', opening: 'I want to ask about help with education.', note: 'For a child under 18, a parent or guardian should fill this in. Please do not send Aadhaar or other documents.' },
];

export const contactLink = (id: string) => `/contact?about=${id}#form`;
/** Where a service leads: competitions to the events, everything else to the form on Contact. */
export const serviceLink = (id: string) => (id === 'events' ? '/events' : contactLink(id));

export const topicById = (id: string | null) => topics.find((topic) => topic.id === id);
