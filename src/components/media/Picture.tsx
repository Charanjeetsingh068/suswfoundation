import type { Photo } from '../../types';

interface Props {
  photo: Photo;
  /** How wide it is on screen, so a phone takes the small file. */
  sizes?: string;
  /** The one picture at the top of a page: loaded at once. */
  first?: boolean;
  /** Beside words that already say the same. */
  plain?: boolean;
}

/** A photograph that fills its box. A sample says so until the real one is in place. */
export default function Picture({ photo, sizes = '(min-width: 768px) 50vw, 100vw', first, plain }: Props) {
  const { src, small, width, height, alt, sample, keep } = photo;
  return (
    <div className={`picture${keep ? ` picture--${keep}` : ''}`}>
      <img
        src={src}
        srcSet={`${small} 640w, ${src} 1200w`}
        sizes={sizes}
        width={width}
        height={height}
        alt={plain ? '' : alt}
        decoding="async"
        {...(first ? { fetchpriority: 'high' } : { loading: 'lazy' })}
      />
      {sample && <span className="picture__sample">Sample photo</span>}
    </div>
  );
}
