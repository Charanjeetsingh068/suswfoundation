import { athleticsResults, cricketFixtures } from '../../data/results';

/** An empty page is not worth a link; it comes back with the first result. */
const hasResults = athleticsResults.length + cricketFixtures.length > 0;

export const mainNav = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Athletics', to: '/athletics' },
  { label: 'Cricket', to: '/cricket' },
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'News', to: '/media' },
  { label: 'Get involved', to: '/get-involved' },
  { label: 'Contact', to: '/contact' },
];
/** Every page, for the footer. */
export const allPages = [
  { label: 'Home', to: '/' },
  ...mainNav.filter(({ to }) => to !== '/services'),
  ...(hasResults ? [{ label: 'Results', to: '/results' }] : []),
  { label: 'Register', to: '/register' },
];
