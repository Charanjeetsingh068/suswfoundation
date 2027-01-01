import { Check } from 'lucide-react';
import type { Photo } from '../../types';
import Picture from '../media/Picture';

export interface PhotoChoice<Id extends string = string> {
  id: Id;
  label: string;
  hint: string;
  photo: Photo;
}
interface Props<Id extends string> {
  /** The question, for screen readers. */
  legend: string;
  choices: PhotoChoice<Id>[];
  picked: Id;
  onPick: (id: Id) => void;
  /** `low`: lower photographs, where a form follows. `rows`: on a phone each choice is a row with a small photograph. */
  look?: 'low' | 'rows';
}

/** Photographs to choose from; the chosen one opens wide. */
export default function PhotoPicker<Id extends string>({ legend, choices, picked, onPick, look }: Props<Id>) {
  return (
    <div className={`steps__pick${look ? ` steps__pick--low steps__pick--${look}` : ''}`} role="group" aria-label={legend}>
      {choices.map(({ id, label, hint, photo }) => (
        <button key={id} type="button" aria-pressed={id === picked} aria-label={label} onClick={() => onPick(id)}>
          <Picture photo={photo} sizes="(min-width: 768px) 65vw, 60vw" plain />
          <span className="steps__label"><b>{label}</b><small>{hint}</small><i aria-hidden="true"><Check /></i></span>
        </button>
      ))}
    </div>
  );
}
