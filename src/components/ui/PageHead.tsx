import type { ReactNode } from 'react';
import HeadArt, { type Art } from '../drawings/HeadArt';
import Breadcrumbs from './Breadcrumbs';

interface Props {
  title: string;
  crumb: string;
  trail?: { label: string; to: string }[];
  art?: Art;
  children?: ReactNode;
}

/** Page header: words on navy, and one drawing in an upright panel. */
export default function PageHead({ title, crumb, trail, art, children }: Props) {
  return (
    <header className={`page-head${art ? ' page-head--art' : ''}`}>
      <div className="wrap">
        <div className="page-head__text">
          <Breadcrumbs trail={trail} current={crumb} />
          <h1>{title}</h1>
          {children && <div className="page-head__lead">{children}</div>}
        </div>
      </div>
      {art && <div className={`page-head__art page-head__art--${art}`}><HeadArt art={art} /></div>}
    </header>
  );
}
