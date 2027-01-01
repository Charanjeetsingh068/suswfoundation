import type { Photo } from '../types';
import { photos } from './photos';

export interface Offer {
  /** The same id as its subject in topics.ts. */
  id: 'sponsor' | 'give';
  label: string;
  hint: string;
  /** On the choice itself. */
  photo: Photo;
  /** Beside the form. */
  beside: Photo;
}

/** Ways to help, on the Get involved page; link to one with offerLink(id). The foundation holds matches and takes entries; it neither gives nor collects kit (owner, 2027-01-01). */
export const offers: Offer[] = [
  {
    id: 'sponsor',
    label: 'Sponsor an event',
    hint: 'Your name on the ground',
    photo: photos.groundAtNight,
    beside: photos.boundary,
  },
  {
    id: 'give',
    label: 'Help a player',
    hint: 'When money is the problem',
    photo: photos.outOfBreath,
    beside: photos.laces,
  },
];

export const offerLink = (id?: Offer['id']) => `/get-involved${id ? `?way=${id}` : ''}#offer`;
