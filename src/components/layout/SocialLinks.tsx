import { Facebook, Instagram, Link as LinkIcon, MapPinned, Youtube } from 'lucide-react';
import { site } from '../../data/site';

const icons: Record<string, typeof Facebook> = { Facebook, Instagram, YouTube: Youtube, Google: MapPinned };

/** Only pages with an address are shown, so no icon leads nowhere. `named` writes the name beside each icon. */
export default function SocialLinks({ social = site.social, named }: { social?: typeof site.social; named?: boolean }) {
  const pages = social.filter(({ href }) => href);
  if (!pages.length) return null;
  return (
    <ul className={named ? 'social social--named' : 'social'}>
      {pages.map(({ name, href }) => {
        const Icon = icons[name] ?? LinkIcon;
        return (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} page`}><Icon aria-hidden="true" />{named && <span>{name}</span>}</a>
          </li>
        );
      })}
    </ul>
  );
}
