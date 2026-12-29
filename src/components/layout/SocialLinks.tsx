import { Facebook, Instagram, Link as LinkIcon, Youtube } from 'lucide-react';
import { site } from '../../data/site';

const icons: Record<string, typeof Facebook> = { Facebook, Instagram, YouTube: Youtube };

/** A page without an address yet shows its icon, but is not a link. */
export default function SocialLinks({ social = site.social }: { social?: typeof site.social }) {
  if (!social.length) return null;
  return (
    <ul className="social">
      {social.map(({ name, href }) => {
        const Icon = icons[name] ?? LinkIcon;
        return (
          <li key={name}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon aria-hidden="true" /></a>
            ) : (
              <span role="img" aria-label={`${name}: link coming soon`} title={`${name}: link coming soon`}><Icon aria-hidden="true" /></span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
