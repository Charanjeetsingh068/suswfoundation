import { Facebook, Instagram, Link as LinkIcon, Youtube } from 'lucide-react';
import { site } from '../../data/site';

const icons: Record<string, typeof Facebook> = { Facebook, Instagram, YouTube: Youtube };

/** Only pages with an address are shown, so no icon leads nowhere. */
export default function SocialLinks({ social = site.social }: { social?: typeof site.social }) {
  const pages = social.filter(({ href }) => href);
  if (!pages.length) return null;
  return (
    <ul className="social">
      {pages.map(({ name, href }) => {
        const Icon = icons[name] ?? LinkIcon;
        return (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon aria-hidden="true" /></a>
          </li>
        );
      })}
    </ul>
  );
}
