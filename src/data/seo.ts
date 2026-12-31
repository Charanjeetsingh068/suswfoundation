import { events } from './events';
import { news } from './news';
import { policies } from './policies';

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const pageMeta: Record<string, PageMeta> = {
  '/': { title: 'Shaheed Udham Singh Sports Welfare Foundation (All India)', description: 'Athletics meets, cricket tournaments and help with coaching, kit, travel and injury care for young players in Ambala, Haryana. A public charitable trust.' },
  '/about': { title: 'About Us', description: 'Who we are, what we set out to do in athletics, cricket and welfare, the nine people who founded the trust, and whose name it carries.' },
  '/services': { title: 'Services for Young Players', description: 'Sports competitions, coaching camps, scholarships, kit, travel and injury help for players in Ambala and across India. See what each service includes.' },
  '/athletics': { title: 'Athletics Competitions in Ambala', description: 'Track and field events for boys and girls in Ambala. See the 100 m, 200 m and long jump, age groups, eligibility and how to register.' },
  '/cricket': { title: 'Cricket Tournaments in Ambala', description: 'Cricket tournaments for teams in Ambala, Haryana. See how the game works, what to bring and how to register your team.' },
  '/events': { title: 'Sports Events in Ambala, Haryana', description: 'Athletics meets and cricket tournaments in Ambala: who can enter, how the day runs, what to bring and how to register.' },
  '/register': { title: 'Athlete and Team Registration', description: 'Register as an athlete or enter your cricket team in Ambala. See what to keep ready, how to send your entry and what happens next.' },
  '/get-involved': { title: 'Sponsor or Support Young Athletes', description: 'Sponsor an event or help young athletes and cricketers with kit, coaching and travel. See where your name goes and what support pays for.' },
  '/media': { title: 'Sports News from Ambala', description: 'News from the foundation in Ambala: what we organise, how a race starts, how to read a cricket score, and how to warm up before you play.' },
  '/gallery': { title: 'Photos and Videos', description: 'Photos and videos of athletics and cricket on open grounds. Filter by sport, open a picture large and swipe through the rest.' },
  '/faq': { title: 'Questions and Answers', description: 'Who can take part, how to enter an athletics meet or a cricket tournament in Ambala, how to ask for support, and how to book a ground.' },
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
