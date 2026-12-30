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
  /** What happens at the ground, in order. */
  order: { title: string; text: string }[];
  bring: string[];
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

export interface NewsItem {
  slug: string;
  title: string;
  category: string;
  /** YYYY-MM-DD, or null until confirmed. */
  date: string | null;
  excerpt: string;
  photo: Photo;
  body: string[];
}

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
  /** The upright cut, for a phone held upright. */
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
  sections: { heading: string; text: string }[];
}
