export type Sport = 'athletics' | 'cricket';
export type EventStatus = 'upcoming' | 'ongoing' | 'completed';

export interface Prize {
  place: string;
  amount: number;
}

export interface Question {
  question: string;
  answer: string;
}

/** `null` means "not confirmed yet" and is shown as TBA. */
export interface SportEvent {
  slug: string;
  sport: Sport;
  name: string;
  summary: string;
  /** Large date figure and month, exactly as announced. */
  day: string;
  month: string;
  /** YYYY-MM-DD, only once the year is confirmed. */
  isoDate: string | null;
  status: EventStatus;
  venue: string;
  reportingTime: string | null;
  entryFee: number | null;
  lastDate: string | null;
  format: string | null;
  disciplines: string[];
  ageGroups: string[];
  categories: string[];
  teams: number | null;
  prizes: Prize[];
  rules: string[];
  documents: string[];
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
