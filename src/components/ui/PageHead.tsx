import type { ReactNode } from 'react';
import HeadArt, { type Art } from '../drawings/HeadArt';
import Breadcrumbs from './Breadcrumbs';
import Words from './Words';

interface Props {
  title: string;
  crumb: string;
  trail?: { label: string; to: string }[];
  art: Art;
  /** Key facts in a strip under the header. */
  facts?: [string, string][];
  children?: ReactNode;
}

const onTrack: Art[] = ['runner', 'relay', 'camera'];

/** Page header: words on navy, and one drawing standing on its own piece of ground. */
export default function PageHead({ title, crumb, trail, art, facts, children }: Props) {
  return (
    <header className="page-head">
      <div className="page-head__main">
        <div className="wrap">
          <div className="page-head__text">
            <Breadcrumbs trail={trail} current={crumb} />
            <h1><Words>{title}</Words></h1>
            {children && <div className="page-head__lead">{children}</div>}
          </div>
        </div>
        <div className={`page-head__art page-head__art--${art}`}>
          <div className={`ground ground--${onTrack.includes(art) ? 'track' : 'crowd'}`} data-depth="16" aria-hidden="true" />
          <HeadArt art={art} />
        </div>
      </div>
      {facts && (
        <ul className="head-facts" aria-label="At a glance">
          {facts.map(([value, label]) => <li key={label}><b>{value}</b><span>{label}</span></li>)}
        </ul>
      )}
    </header>
  );
}
