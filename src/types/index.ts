export type Sport = 'athletics' | 'cricket';
export type EventStatus = 'upcoming' | 'ongoing' | 'completed';

export interface Question {
  question: string;
  answer: string;
  /** Also asked on Home. */
  onHome?: boolean;
}

export interface SportEvent {
  slug: string;
  sport: Sport;
  name: string;
  summary: string;
  /** YYYY-MM-DD, only once the year is confirmed. */
  isoDate: string | null;
  status: EventStatus;
  venue: string;
  disciplines: string[];
  ageGroups: string[];
  categories: string[];
  enterAs: string;
  /** The words on the link that leads to the entry form. */
  enterLabel: string;
  /** Who can enter, when there are no age groups. The part before the first " from " stands large. */
  openTo?: string;
  /** On the ticket, at the top of its own page, beside the steps of the day, and beside what to bring. */
  photos: { ticket: Photo; banner: Photo; day: Photo; bag: Photo };
  /** What happens at the ground, in order. */
  order: { title: string; text: string }[];
  bring: { icon: 'papers' | 'shoes' | 'water' | 'people' | 'list' | 'guard' | 'shirt'; title: string; text: string }[];
  questions: Question[];
}

export interface AthleticsResult {
  eventSlug: string;
  discipline: string;
  group: string;
  rank: number;
  name: string;
  club: string;
  mark: string;
}

export interface CricketFixture {
  eventSlug: string;
  match: string;
  teamA: string;
  teamB: string;
  time: string;
  result: string | null;
}

export interface Blog {
  slug: string;
  title: string;
  category: 'Foundation' | 'Athletics' | 'Cricket';
  /** YYYY-MM-DD, or null until confirmed. */
  date: string | null;
  /** The place among stories without a date. */
  order: number;
  excerpt: string;
  photo: Photo;
  minutes: number;
  blocks: Block[];
}

/** One piece of a story. */
export type Block =
  | { kind: 'text' | 'note'; text: string }
  | { kind: 'heading'; text: string; id: string }
  | { kind: 'list' | 'steps'; items: string[] }
  | { kind: 'photo'; photo: Photo };

export interface Photo {
  name: string;
  src: string;
  /** The same picture 480px wide, for thumbnails. */
  small: string;
  /** Every width there is, for the browser to choose from. */
  srcSet: string;
  /** An upright cut of the same picture, for boxes taller than they are wide. */
  tall?: string;
  alt: string;
  width: number;
  height: number;
  album: 'Athletics' | 'Cricket' | 'Ground' | 'Care';
  caption: string;
  /** Keep this side when the box cuts the picture. */
  keep?: 'left' | 'right' | 'top';
  /** Page of the stock picture, while this is only a sample. */
  sample?: string;
}

export interface Film {
  src: string;
  /** What is to be seen, in one line. */
  text: string;
  /** The film for a phone held upright: an upright cut, or a smaller copy. */
  tall?: string;
  poster: Photo;
  title: string;
}

export interface Member {
  name: string;
  role: string;
  photo: string;
}

export interface Policy {
  slug: string;
  title: string;
  description: string;
  /** The whole policy in one line. */
  short: string;
  sections: { heading: string; text: string }[];
}
