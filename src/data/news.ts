import type { NewsItem } from '../types';
import { photos } from './photos';

export const news: NewsItem[] = [
  {
    slug: 'athletics-and-cricket-in-ambala',
    title: 'Athletics and cricket in Ambala: what we are organising',
    category: 'Events',
    date: null, // TODO: publishing date.
    excerpt: 'An athletics meet for young runners and jumpers, and a cricket tournament for local teams, at the Open Ground, Ambala.',
    photo: photos.cricketFromAbove,
    body: [
      'The foundation organises two kinds of event in Ambala: an athletics meet for young runners and jumpers, and a cricket tournament for local teams.',
      'The athletics meet has the 100 metres, the 200 metres and the long jump. Boys and girls can enter in the Under 12, 14, 16, 18 and 20 age groups. No club or school team is needed.',
      'For cricket, the captain enters the whole side with one form. We confirm the playing conditions with each captain when we reply.',
      'To hear about the next event, send us a WhatsApp message. We share the details directly with players and captains.',
    ],
  },
  {
    slug: 'a-sports-trust-for-ambala',
    title: 'Why we set up a sports trust in Ambala',
    category: 'About the foundation',
    date: null, // TODO: publishing date.
    excerpt: 'Nine people founded a public charitable trust to help players who have the talent but not the means.',
    photo: photos.runner,
    body: [
      'Shaheed Udham Singh Sports Welfare Foundation (All India) is a public charitable trust, set up in Ambala by nine founding members.',
      'Its deed names the work: competitions and coaching camps, scholarships and kit for talented players from weaker sections, and medical help for those who are injured.',
      'It also asks us to include women, rural youth and differently-abled people, whatever their caste, creed or region.',
      'The trust does not work for profit. The deed requires a chartered accountant to audit the accounts every year.',
    ],
  },
];

export const newsBySlug = (slug?: string) => news.find((item) => item.slug === slug);
