import type { ReactNode } from 'react';
import type { Photo } from '../../types';
import Picture from '../media/Picture';

/** Two halves, edge to edge: a photograph and the words that go with it. */
export default function Duo({ photo, flip, children }: { photo: Photo; /** The photograph on the right. */ flip?: boolean; children: ReactNode }) {
  return (
    <section className={`duo${flip ? ' duo--flip' : ''}`}>
      <div className="duo__photo" data-motion="settle"><Picture photo={photo} /></div>
      <div className="duo__text">{children}</div>
    </section>
  );
}
