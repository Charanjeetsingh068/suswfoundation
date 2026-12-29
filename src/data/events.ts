import type { SportEvent } from '../types';

/**
 * Add an event here and its ticket, detail page and sitemap entry appear by themselves.
 * The owner does not want dates, team counts, prizes or fees on the site (docs/FACTS.md).
 */
export const events: SportEvent[] = [
  {
    slug: 'athletics-meet-ambala',
    sport: 'athletics',
    name: 'Athletics Meet, Ambala',
    summary: '100 m, 200 m and long jump for boys and girls in five age groups.',
    isoDate: null, // Only used for search engines, once the owner wants dates published.
    status: 'upcoming',
    venue: 'Open Ground, Ambala', // TODO: exact ground.
    disciplines: ['100 m', '200 m', 'Long jump'],
    ageGroups: ['Under 12', 'Under 14', 'Under 16', 'Under 18', 'Under 20'],
    categories: ['Boys', 'Girls'],
    enterAs: 'Individual athlete',
    order: [
      { title: 'Report', text: 'Come to the desk, give your name and collect your number.' },
      { title: 'Warm up', text: 'Jog, stretch and do a few short runs before your event is called.' },
      { title: 'Compete', text: 'Run in your own lane, or take your jumps in turn.' },
      { title: 'Results', text: 'Times and distances are checked and then read out.' },
    ],
    bring: ['Proof of age: we check the age group at the ground', 'Running shoes that already fit well', 'Water and a light snack', 'A parent or guardian, if you are under 18'],
    questions: [
      { question: 'Who can take part?', answer: 'Boys and girls in the Under 12, 14, 16, 18 and 20 age groups. Ask us for the cut-off date if you are close to the limit.' },
      { question: 'Can I enter more than one event?', answer: 'Yes. You can choose the 100 m, the 200 m and the long jump on the same form.' },
      { question: 'Do I need to belong to a club or school team?', answer: 'No. You enter for yourself, or a parent or guardian enters you.' },
    ],
  },
  {
    slug: 'cricket-tournament-ambala',
    sport: 'cricket',
    name: 'Cricket Tournament, Ambala',
    summary: 'A tournament for local teams. The captain enters the whole side with one form.',
    isoDate: null,
    status: 'upcoming',
    venue: 'Open Ground, Ambala', // TODO: exact ground.
    disciplines: [],
    ageGroups: [],
    categories: [],
    enterAs: 'Team, by its captain',
    order: [
      { title: 'Report', text: 'The captain brings the team to the desk and hands over the team list.' },
      { title: 'Toss', text: 'The two captains and the umpire toss a coin. The winner chooses to bat or bowl.' },
      { title: 'Play', text: 'Each side bats once. The umpire’s decision is final.' },
      { title: 'Result', text: 'Both captains check the scorebook before the result is published.' },
    ],
    bring: ['The names of your players, as on the entry form', 'Your own bats, pads, gloves and helmets', 'The same playing kit for everyone, if you have it', 'Water for the team'],
    questions: [
      { question: 'Who fills in the form?', answer: 'The captain, once, for the whole team.' },
      { question: 'What do we need to enter?', answer: 'A team name, the captain’s name and mobile number, your village or city, and the names of the players.' },
      { question: 'How many overs is a match, and which ball is used?', answer: 'We confirm the playing conditions with each captain when we reply to the entry.' },
    ],
  },
];

export const eventBySlug = (slug?: string) => events.find((event) => event.slug === slug);
export const eventsBySport = (sport: SportEvent['sport']) => events.filter((event) => event.sport === sport);
