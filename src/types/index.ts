export type Sport = 'athletics' | 'cricket';
export type EventStatus = 'upcoming' | 'ongoing' | 'completed';

export interface Question {
  question: string;
  answer: string;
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
  /** The drawing beside the story on the news page. */
  picture: 'sports' | 'emblem';
  body: string[];
}

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  album: string;
}

export interface Video {
  youtubeId: string;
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
