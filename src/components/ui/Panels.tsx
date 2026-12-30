import type { ReactNode } from 'react';
import type { Photo } from '../../types';
import Picture from '../media/Picture';
import CheckList from './CheckList';

export interface Panel {
  title: string;
  photo: Photo;
  text: string;
  /** Says what the list holds. */
  listTitle: string;
  list: string[];
  actions: ReactNode;
}

/** The two sports side by side, each with its photograph, what matters and what to do next. */
export default function Panels({ label, panels }: { label: string; panels: Panel[] }) {
  return (
    <ul className="panels" aria-label={label}>
      {panels.map(({ title, photo, text, listTitle, list, actions }) => (
        <li key={title} className="panel">
          <div className="panel__photo" data-motion="settle"><Picture photo={photo} /></div>
          <div className="panel__text">
            <h3>{title}</h3>
            <p>{text}</p>
            <p className="panel__list">{listTitle}</p>
            <CheckList items={list} />
            <div className="actions">{actions}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
