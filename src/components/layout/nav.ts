export const mainNav = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Athletics', to: '/athletics' },
  { label: 'Cricket', to: '/cricket' },
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Get involved', to: '/get-involved' },
  { label: 'Contact', to: '/contact' },
];
/** Every page, for the footer: all of the top menu and the two that are not in it. */
export const allPages = [
  { label: 'Home', to: '/' },
  ...mainNav,
  { label: 'Questions', to: '/faq' },
  { label: 'Register', to: '/register' },
];
