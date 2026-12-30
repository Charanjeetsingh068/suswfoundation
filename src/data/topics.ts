export interface TopicField {
  name: string;
  label: string;
  /** `text` when there are no options. */
  type?: 'date';
  options?: string[];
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
const place = { name: 'place', label: 'Village or city', error: 'Enter your village or city' };
const underAge = 'For a player under 18, a parent or guardian should fill this in. Please do not send Aadhaar or other documents.';

/** Everything people write to us about. One form on the Contact page serves them all; link to it with /contact?about=<id>#form. */
export const topics: Topic[] = [
  {
    id: 'athletics',
    label: 'Enter athletics',
    hint: '100 m, 200 m or long jump',
    opening: 'I want to enter the athletics meet.',
    fields: [
      { name: 'ageGroup', label: 'Age group', options: ['Under 12', 'Under 14', 'Under 16', 'Under 18', 'Under 20'], error: 'Choose an age group' },
      { name: 'category', label: 'Boys or girls', options: ['Boys', 'Girls'], error: 'Choose boys or girls' },
      { name: 'event', label: 'Event', options: ['100 m', '200 m', 'Long jump', 'More than one'], error: 'Choose an event' },
      place,
    ],
    note: underAge,
  },
  {
    id: 'cricket',
    label: 'Enter a cricket team',
    hint: 'One message, sent by the captain',
    opening: 'I want to enter a cricket team.',
    fields: [{ name: 'team', label: 'Team name', error: 'Enter the team name' }, place],
    note: 'You can add the names of your players in the message.',
  },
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
export const topicById = (id: string | null) => topics.find((topic) => topic.id === id);
