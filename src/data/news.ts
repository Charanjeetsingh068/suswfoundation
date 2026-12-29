import type { NewsItem } from '../types';

export const news: NewsItem[] = [
  {
    slug: 'athletics-and-cricket-in-ambala',
    title: 'Two days of sport in Ambala: athletics, then cricket',
    category: 'Announcement',
    date: null, // TODO: publishing date.
    excerpt: 'Athletics on 26 December and our 1st Cricket Tournament on 27 December, both at the Open Ground, Ambala.',
    body: [
      'The foundation is holding an athletics meet on 26 December and its 1st Cricket Tournament on 27 December. Both are at the Open Ground, Ambala.',
      'The athletics meet has three events: 100 metres, 200 metres and long jump. Boys and girls can enter in the Under 12, 14, 16, 18 and 20 age groups.',
      'The cricket tournament has places for 32 teams. The winners receive ₹25,000 and the runners-up ₹11,000.',
    ],
  },
];

export const newsBySlug = (slug?: string) => news.find((item) => item.slug === slug);
