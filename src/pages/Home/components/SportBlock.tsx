import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import CheckList from '../../../components/ui/CheckList';
import SectionHeading from '../../../components/ui/SectionHeading';

interface Props {
  title: string;
  text: string;
  /** Extra drawing or list between the words and the links. */
  children?: ReactNode;
  checks?: string[];
  art: ReactNode;
  ground: 'track' | 'wicket';
  links: { label: string; to: string }[];
}

/** Half picture, half words about one sport. */
export default function SportBlock({ title, text, children, checks, art, ground, links }: Props) {
  return (
    <section className={`duo${ground === 'wicket' ? ' duo--flip' : ''}`}>
      <div className={`duo__art duo__art--${ground}`} aria-hidden="true">{art}</div>
      <div className="duo__text">
        <SectionHeading title={title}>{text}</SectionHeading>
        {children}
        {checks && <CheckList items={checks} />}
        <p className="duo__links">{links.map(({ label, to }) => <Link key={to} className="text-link" to={to}>{label}</Link>)}</p>
      </div>
    </section>
  );
}
