import { X } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Photo } from '../../../types';

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  const photo = photos[open];
  const move = (by: number) => setOpen((open + by + photos.length) % photos.length);

  return (
    <>
      <ul className="photo-grid" data-motion="shutter">
        {photos.map(({ src, alt, width, height }, i) => (
          <li key={src}>
            <button type="button" aria-label={`Open photo: ${alt}`} onClick={() => { setOpen(i); dialog.current?.showModal(); }}>
              <img src={src} alt="" width={width} height={height} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {/* Esc closes the dialog natively. */}
      <dialog className="lightbox" ref={dialog} aria-label="Photo">
        <button className="icon-button" type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        <figure>
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
          <figcaption>{photo.alt}</figcaption>
        </figure>
        <div className="actions">
          <button className="button button--line-light" type="button" onClick={() => move(-1)}>Previous</button>
          <button className="button button--line-light" type="button" onClick={() => move(1)}>Next</button>
        </div>
      </dialog>
    </>
  );
}
