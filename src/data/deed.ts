import pages from '../assets/documents/trust-deed-pages-760.webp';
import pagesSmall from '../assets/documents/trust-deed-pages-400.webp';
import file from '../assets/documents/trust-deed-public.pdf';

/**
 * The trust deed as the public may see it: pictures of the typed text, with parents' names, home addresses, ages,
 * occupations and the ID number covered for good. The original stays in docs/ and out of git. It carries no signature or
 * registration stamp, so never call this copy signed or registered.
 */
export const deed = {
  file,
  size: 'PDF, 11 pages, 1.5 MB',
  /** Pages 1 to 5 under one another, front page on top; from the same covered copy. */
  pages: { src: pages, small: pagesSmall, width: 760, height: 4197 },
  promises: [
    { title: 'No profit', text: 'All income goes to the aims of the trust.' },
    { title: 'Nothing for the founders', text: 'Trustees and their families take no benefit from it.' },
    { title: 'Open to every Indian', text: 'Whatever their caste, creed or religion.' },
    { title: 'Accounts checked', text: 'By a chartered accountant, for each year from April to March.' },
    { title: 'A board that meets', text: 'At least twice a year, with written minutes.' },
    { title: 'For good', text: 'If the trust ever closes, what is left goes to a similar charity.' },
  ],
};
