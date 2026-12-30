import type { Photo } from '../../types';

interface Props {
  photo: Photo;
  /** How wide the picture is drawn, the part cut away by its box included, so the browser takes a file that is sharp but no larger. */
  sizes?: string;
  /** When the box stands upright: from then on the upright cut is used. */
  tall?: { when: string; sizes: string };
  /** The one picture at the top of a page: loaded at once. */
  first?: boolean;
  /** Beside words that already say the same. */
  plain?: boolean;
}

/** A photograph that fills its box. A sample says so until the real one is in place. */
export default function Picture({ photo, sizes = '(min-width: 768px) 56vw, 100vw', tall, first, plain }: Props) {
  const { src, srcSet, width, height, alt, sample, keep } = photo;
  return (
    <div className={`picture${keep ? ` picture--${keep}` : ''}`}>
      <picture>
        {tall && photo.tall && <source media={tall.when} srcSet={photo.tall} sizes={tall.sizes} />}
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={plain ? '' : alt}
          decoding="async"
          {...(first ? { fetchpriority: 'high' } : { loading: 'lazy' })}
        />
      </picture>
      {sample && <span className="picture__sample">Sample photo</span>}
    </div>
  );
}
