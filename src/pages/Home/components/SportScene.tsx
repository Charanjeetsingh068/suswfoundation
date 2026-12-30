import { Link } from 'react-router-dom';
import Picture from '../../../components/media/Picture';
import SectionHeading from '../../../components/ui/SectionHeading';
import type { Photo } from '../../../types';

interface Props {
  photo: Photo;
  title: string;
  text: string;
  links: { label: string; to: string }[];
  /** Picture on the right. */
  flip?: boolean;
}

/** Half photograph, half words about one sport. The picture settles into its frame with the scroll. */
export default function SportScene({ photo, title, text, links, flip }: Props) {
  return (
    <section className={`duo duo--sport${flip ? ' duo--flip' : ''}`}>
      <div className="duo__photo" data-motion="settle"><Picture photo={photo} /></div>
      <div className="duo__text">
        <SectionHeading title={title}>{text}</SectionHeading>
        <p className="duo__links">{links.map(({ label, to }) => <Link key={to} className="text-link" to={to}>{label}</Link>)}</p>
      </div>
    </section>
  );
}
