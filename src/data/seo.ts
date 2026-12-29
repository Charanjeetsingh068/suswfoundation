import { events } from './events';
import { news } from './news';
import { policies } from './policies';

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const pageMeta: Record<string, PageMeta> = {
  '/': { title: 'Shaheed Udham Singh Sports Welfare Foundation (All India)', description: 'Athletics and cricket events for young players in Ambala, Haryana, in the name of Shaheed Udham Singh. See events and register as an athlete or team.' },
  '/about': { title: 'About Us', description: 'Why the foundation carries the name of Shaheed Udham Singh, our aims in sport and welfare, and the people who run the trust.' },
  '/athletics': { title: 'Athletics Competitions in Ambala', description: 'Track and field events for boys and girls in Ambala. See the 100 m, 200 m and long jump, age groups, eligibility and how to register.' },
  '/cricket': { title: 'Cricket Tournaments in Ambala', description: 'Cricket tournaments for teams in Ambala, Haryana. See format, rules, fixtures and prizes, and register your team.' },
  '/events': { title: 'Sports Events in Ambala, Haryana', description: 'Upcoming and past athletics and cricket events in Ambala, with dates, venue, age groups and registration details.' },
  '/register': { title: 'Athlete and Team Registration', description: 'Register as an athlete or enter your cricket team. Check age group, eligibility and documents before you begin.' },
  '/results': { title: 'Fixtures and Results', description: 'Fixtures and match results for cricket, plus timings, distances and places for athletics events in Ambala.' },
  '/get-involved': { title: 'Sponsor or Support Young Athletes', description: 'Sponsor an event or help young athletes and cricketers with kit, coaching and travel. See packages and where support goes.' },
  '/media': { title: 'Sports News, Photos and Videos', description: "News, photos and videos from the foundation's athletics and cricket events in Ambala." },
  '/contact': { title: 'Contact Us, Saha, Ambala', description: 'Call, WhatsApp or visit our office in Saha, Ambala about events, registration or sponsorship.' },
};

/** Every address that is turned into a ready HTML file and listed in the sitemap. */
export const allPaths: { path: string; noindex?: boolean }[] = [
  ...Object.keys(pageMeta).map((path) => ({ path })),
  ...events.map(({ slug }) => ({ path: `/events/${slug}` })),
  ...news.map(({ slug }) => ({ path: `/news/${slug}` })),
  // Draft policies stay out of search until reviewed.
  ...policies.map(({ slug }) => ({ path: `/${slug}`, noindex: true })),
];
