import { useState } from 'react';
import Picture from '../../../components/media/Picture';
import type { Photo } from '../../../types';

/** One photograph at a time. A new one is wiped across the old one, which stays under it until it is covered. */
export default function PhotoSwap({ photo }: { photo: Photo }) {
  const [[now, before], setShown] = useState<[Photo, Photo?]>([photo]);
  if (now !== photo) setShown([photo, now]);
  return (
    <div className="swap">
      {before && <div key={before.name} className="swap__old" aria-hidden="true"><Picture photo={before} sizes="(min-width: 1024px) 46vw, 100vw" plain /></div>}
      <div key={now.name} className={before && 'swap__new'}><Picture photo={now} sizes="(min-width: 1024px) 46vw, 100vw" /></div>
    </div>
  );
}
