import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Picture from './Picture';
import type { Photo } from '../../types';

const SWIPE = 50;

/** Rows of different widths that always fill the line. One tap opens a photo large. */
export default function PhotoWall({ photos, few, flow }: { photos: Photo[]; /** Pictures travel to their new place when the wall changes. */ flow?: boolean; /** A handful on Home: on a phone they stand in one row to swipe. */ few?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [open, setOpen] = useState(0);
  /** Which side the next picture comes in from. */
  const [way, setWay] = useState<'next' | 'back'>('next');
  const strip = useRef<HTMLUListElement>(null);
  const photo = photos[open] ?? photos[0];
  const show = (i: number, by: number) => {
    setWay(by < 0 ? 'back' : 'next');
    setOpen((i + photos.length) % photos.length);
  };
  const move = (by: number) => show(open + by, by);

  // Keeps the small picture of the one on show in the middle, and fetches its neighbours so they are ready.
  useEffect(() => {
    if (!dialog.current?.open || !strip.current) return;
    const thumb = strip.current.children[open] as HTMLElement;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.current.scrollTo?.({ left: thumb.offsetLeft - (strip.current.clientWidth - thumb.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    [1, -1].forEach((by) => { new Image().src = photos[(open + by + photos.length) % photos.length].src; });
  }, [open, photos]);

  return (
    <>
      <ul className={`wall${few ? ' wall--few' : ''}${flow ? ' flow' : ''}`} data-motion="glide">
        {photos.map((item, i) => (
          <li key={item.name} style={flow ? ({ '--shot': `shot-${item.name}` } as CSSProperties) : undefined}>
            <button type="button" aria-label={`Open photo: ${item.alt}`} onClick={() => { setOpen(i); dialog.current?.showModal(); }}>
              <Picture photo={item} plain sizes={`(min-width: 768px) ${i % 5 ? 46 : 63}vw, 90vw`} />
              <span className="wall__name">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {/* Esc closes the dialog natively. */}
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Photo"
        onKeyDown={({ key }) => {
          if (key === 'ArrowRight') move(1);
          if (key === 'ArrowLeft') move(-1);
        }}
      >
        <button className="icon-button lightbox__close" type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        <figure
          onTouchStart={(e) => { touch.current = e.changedTouches[0].clientX; }}
          onTouchEnd={(e) => {
            const by = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(by) > SWIPE) move(by < 0 ? 1 : -1);
          }}
        >
          <img key={photo.name} className={`lightbox__photo lightbox__photo--${way}`} src={photo.src} srcSet={photo.srcSet} sizes="92vw" alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
          <figcaption aria-live="polite">
            <b>{photo.caption}</b>
            <span>{photo.album}{photo.sample && ', sample photo'}</span>
            <span>{open + 1} of {photos.length}</span>
          </figcaption>
        </figure>
        <button className="lightbox__arrow lightbox__arrow--back" type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
        <button className="lightbox__arrow lightbox__arrow--next" type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
        <ul className="lightbox__strip" ref={strip} aria-label="All photos in this view">
          {photos.map(({ name, small, caption }, i) => (
            <li key={name}>
              <button type="button" aria-label={`Show ${caption}`} aria-current={i === open ? 'true' : undefined} onClick={() => show(i, i - open)}><img src={small} alt="" width={96} height={64} loading="lazy" /></button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
