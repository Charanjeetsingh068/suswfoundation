import type { ReactNode } from 'react';
import type { Film, Photo } from '../../types';
import GroundFilm from '../media/GroundFilm';
import Picture from '../media/Picture';
import Breadcrumbs from './Breadcrumbs';
import Words from './Words';

interface Props {
  title: string;
  crumb: string;
  trail?: { label: string; to: string }[];
  /** One of these fills the banner; a photograph or a film. */
  photo?: Photo;
  film?: Film;
  /** Key facts in a strip under the banner. */
  facts?: [string, string][];
  children?: ReactNode;
}

/** The banner of an inner page, in the manner of Home: the picture runs out into the navy ground the words stand on. */
export default function PageHead({ title, crumb, trail, photo, film, facts, children }: Props) {
  const look = photo || film ? ' page-head--photo' : '';
  return (
    <header className={`page-head${look}`}>
      <div className="page-head__main">
        {film && <div className="page-head__photo" data-zoom><GroundFilm film={film} auto sizes="(min-width: 1024px) 68vw, (min-width: 640px) 140vw, 110vw" /></div>}
        {photo && <div className="page-head__photo" data-zoom><Picture photo={photo} first sizes="(min-width: 1024px) 68vw, (min-width: 640px) 100vw, 140vw" /></div>}
        <div className="wrap page-head__in">
          <div className="page-head__text">
            <Breadcrumbs trail={trail} current={crumb} />
            <h1><Words>{title}</Words></h1>
            {children && <div className="page-head__lead">{children}</div>}
          </div>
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
