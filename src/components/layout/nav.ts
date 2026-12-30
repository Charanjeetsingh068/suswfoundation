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
  { label: 'Questions', to: '/faq' },
  { label: 'Register', to: '/register' },
];
