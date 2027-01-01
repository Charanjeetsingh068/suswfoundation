import type { SportEvent } from '../types';
import { photos } from './photos';

/**
 * Add an event here and its ticket, its own page, its entry form and its sitemap entry appear by themselves.
 * With three or more open events the Events page also gets a filter by sport.
 * `status`: 'upcoming', 'ongoing' (marked "On now") or 'completed' (moves to "Finished", takes no entries).
 * `isoDate`: leave it null and people ask for the date on WhatsApp. Give one and it is shown, and the event closes by itself after that day.
 * Results for an event go in results.ts with its slug and appear on its page.
 * The owner does not want dates, team counts, prizes or fees on the site (docs/FACTS.md).
 */
export const events: SportEvent[] = [
  {
    slug: 'athletics-meet-ambala',
    sport: 'athletics',
    name: 'Athletics Meet, Ambala',
    summary: '100 m, 200 m and long jump for boys and girls in five age groups.',
    isoDate: null, // The owner wants no dates on the site for now.
    status: 'upcoming',
    venue: 'Open Ground, Ambala', // TODO: exact ground.
    disciplines: ['100 m', '200 m', 'Long jump'],
    ageGroups: ['Under 12', 'Under 14', 'Under 16', 'Under 18', 'Under 20'],
    categories: ['Boys', 'Girls'],
    enterAs: 'Individual athlete',
    enterLabel: 'Enter as an athlete',
    photos: { ticket: photos.runners, banner: photos.sunrise, day: photos.trackStart, bag: photos.shoes },
    order: [
      { title: 'Report', text: 'Come to the desk, give your name and collect your number.' },
      { title: 'Warm up', text: 'Jog, stretch and do a few short runs before your event is called.' },
      { title: 'Compete', text: 'Run in your own lane, or take your jumps in turn.' },
      { title: 'Results', text: 'Times and distances are checked and then read out.' },
    ],
    bring: [
      { icon: 'papers', title: 'Proof of age', text: 'We check the age group at the ground.' },
      { icon: 'shoes', title: 'Running shoes', text: 'Your own pair, one that already fits you well.' },
      { icon: 'water', title: 'Water and a light snack', text: 'For the time between your events.' },
      { icon: 'people', title: 'A parent or guardian', text: 'If you are under 18.' },
    ],
    questions: [
      { question: 'Who can take part?', answer: 'Boys and girls in the Under 12, 14, 16, 18 and 20 age groups. Ask us for the cut-off date if you are close to the limit.' },
      { question: 'Can I enter more than one event?', answer: 'Yes. Choose from the 100 m, the 200 m and the long jump, and tell us in your message.' },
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
    enterLabel: 'Enter a team',
    openTo: 'Local teams from villages, schools and clubs',
    photos: { ticket: photos.atTheCrease, banner: photos.atTheStumps, day: photos.batterAndBowler, bag: photos.kit },
    order: [
      { title: 'Report', text: 'The captain brings the team to the desk and hands over the team list.' },
      { title: 'Toss', text: 'The two captains and the umpire toss a coin. The winner chooses to bat or bowl.' },
      { title: 'Play', text: 'Each side bats once. The umpire’s decision is final.' },
      { title: 'Result', text: 'Both captains check the scorebook before the result is published.' },
    ],
    bring: [
      { icon: 'list', title: 'The names of your players', text: 'On one sheet, for the desk.' },
      { icon: 'guard', title: 'Your own playing gear', text: 'Bats, pads, gloves and helmets. We do not supply kit.' },
      { icon: 'shirt', title: 'Your team’s own shirts', text: 'In the same colours, if you have them.' },
      { icon: 'water', title: 'Water', text: 'Enough for the whole team.' },
    ],
    questions: [
      { question: 'Who fills in the form?', answer: 'The captain, once, for the whole team.' },
      { question: 'What do we need to enter?', answer: 'A team name, the captain’s name and mobile number, and your village or city. We talk about the rest.' },
      { question: 'How many overs is a match, and which ball is used?', answer: 'We confirm the playing conditions with each captain when we reply to the entry.' },
    ],
  },
];

export const eventBySlug = (slug?: string | null) => events.find((event) => event.slug === slug);
export const eventsBySport = (sport: SportEvent['sport']) => events.filter((event) => event.sport === sport);
/** Every question about a sport, once, however many events ask it. */
export const questionsBySport = (sport: SportEvent['sport']) =>
  eventsBySport(sport).flatMap(({ questions }) => questions).filter(({ question }, i, all) => all.findIndex((one) => one.question === question) === i);
/** What to bring, each in one line. */
export const bringLines = ({ bring }: SportEvent) => bring.map(({ title, text }) => `${title}: ${text[0].toLowerCase()}${text.slice(1, -1)}`);
