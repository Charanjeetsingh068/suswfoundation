export interface TopicField {
  name: string;
  label: string;
  /** `text` when there are no options. */
  type?: 'date';
  options?: string[];
  /** The message can be sent without it. */
  optional?: true;
  /** More than one option can be chosen. */
  many?: true;
  error: string;
}

export interface Topic {
  id: string;
  label: string;
  hint: string;
  /** First line of the message we receive. */
  opening: string;
  fields: TopicField[];
  note?: string;
}

const sport = { name: 'sport', label: 'Sport', options: ['Athletics', 'Cricket', 'Another sport'], error: 'Choose a sport' };
export const place = { name: 'place', label: 'Village or city', error: 'Enter your village or city' };
export const underAge = 'For a player under 18, a parent or guardian should fill this in. Please do not send Aadhaar or other documents.';

/** What people write to us about from the Contact page; link to it with /contact?about=<id>#form. An entry to an event is filled in on the page of that event: entry.ts. */
export const topics: Topic[] = [
  {
    id: 'ground',
    label: 'Book a ground',
    hint: 'Ask about a day and a time',
    opening: 'I want to ask about booking a ground.',
    fields: [
      sport,
      { name: 'day', label: 'Preferred day', type: 'date', error: 'Choose a day' },
      { name: 'time', label: 'Time of day', options: ['Morning', 'Afternoon', 'Evening'], error: 'Choose a time of day' },
    ],
    note: 'This is an enquiry, not a booking. We reply with what is possible.',
  },
  {
    id: 'support',
    label: 'Help for a player',
    hint: 'Kit, coaching, travel or injury',
    opening: 'I need help for a player.',
    fields: [
      sport,
      { name: 'need', label: 'What is needed', options: ['Kit', 'Coaching', 'Travel', 'Scholarship', 'Help after an injury'], error: 'Choose what is needed' },
    ],
    note: underAge,
  },
  {
    id: 'education',
    label: 'Education',
    hint: 'School, skills or a scholarship',
    opening: 'I want to ask about help with education.',
    fields: [{ name: 'need', label: 'What is it about', options: ['School', 'Skill training', 'Computer and digital skills', 'Scholarship'], error: 'Choose what it is about' }, place],
    note: 'For a child under 18, a parent or guardian should fill this in. Please do not send Aadhaar or other documents.',
  },
  { id: 'sponsor', label: 'Sponsor or give', hint: 'An event, a kit or a player', opening: 'I want to sponsor or support the foundation.', fields: [] },
  { id: 'other', label: 'Something else', hint: 'Any other question', opening: 'I have a question for the foundation.', fields: [] },
];

export const contactLink = (id: string) => `/contact?about=${id}#form`;
/** Where a service leads: competitions to the events and their entry forms, everything else to the Contact form. */
export const serviceLink = (id: string) => (id === 'events' ? '/events' : contactLink(id));

export const topicById = (id: string | null) => topics.find((topic) => topic.id === id);
