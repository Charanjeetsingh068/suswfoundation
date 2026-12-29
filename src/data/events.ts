import type { SportEvent } from '../types';

/** Add an event here and its card, detail page and sitemap entry appear by themselves. */
export const events: SportEvent[] = [
  {
    slug: 'athletics-meet-ambala',
    sport: 'athletics',
    name: 'Athletics Meet, Ambala',
    summary: '100 m, 200 m and long jump for boys and girls in five age groups.',
    day: '26',
    month: 'December',
    isoDate: null, // TODO: add once the year is confirmed.
    status: 'upcoming',
    venue: 'Open Ground, Ambala', // TODO: exact ground.
    reportingTime: null,
    entryFee: null,
    lastDate: null,
    format: null,
    disciplines: ['100 m', '200 m', 'Long jump'],
    ageGroups: ['Under 12', 'Under 14', 'Under 16', 'Under 18', 'Under 20'],
    categories: ['Boys', 'Girls'],
    teams: null,
    prizes: [],
    rules: [], // TODO
    documents: [], // TODO
    questions: [
      {
        question: 'Who can take part?',
        answer: 'Boys and girls in the Under 12, 14, 16, 18 and 20 age groups. The cut-off date for age is still to be announced.',
      },
      {
        question: 'Which events are there?',
        answer: '100 metres, 200 metres and long jump.',
      },
    ],
  },
  {
    slug: 'first-cricket-tournament-ambala',
    sport: 'cricket',
    name: '1st Cricket Tournament, Ambala',
    summary: '32 teams, with prize money for the winners and the runners-up.',
    day: '27',
    month: 'December',
    isoDate: null, // TODO: add once the year is confirmed.
    status: 'upcoming',
    venue: 'Open Ground, Ambala', // TODO: exact ground.
    reportingTime: null,
    entryFee: null,
    lastDate: null,
    format: null, // TODO: overs, ball and squad size.
    disciplines: [],
    ageGroups: [],
    categories: [],
    teams: 32,
    prizes: [
      { place: 'Winners', amount: 25000 },
      { place: 'Runners-up', amount: 11000 },
    ],
    rules: [], // TODO
    documents: [], // TODO
    questions: [
      { question: 'How many teams can play?', answer: '32 teams.' },
      {
        question: 'What is the prize money?',
        answer: '₹25,000 for the winners and ₹11,000 for the runners-up.',
      },
    ],
  },
];

export const eventBySlug = (slug?: string) => events.find((event) => event.slug === slug);
export const eventsBySport = (sport: SportEvent['sport']) => events.filter((event) => event.sport === sport);
