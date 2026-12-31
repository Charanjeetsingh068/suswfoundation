import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Film } from '../../types';
import Picture from './Picture';

/** A phone held upright, where only the middle of a wide film would be seen. */
export const UPRIGHT = '(max-width: 639px) and (orientation: portrait)';

/** Not for people who asked for less motion, and not on a slow or data-saving connection: they keep the still. */
function mayStart() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  return (
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !connection?.saveData &&
    !/2g|3g/.test(connection?.effectiveType ?? '')
  );
}

/** A still first. The film is downloaded after the page has loaded, or when it is asked for, and rests while out of view. */
export default function GroundFilm({ film, auto, play: asked = false, sizes, upright }: { film: Film; auto?: boolean; /** Somebody has just picked this film: it starts at once. */ play?: boolean; sizes?: string; /** Width of the upright cut on a phone, where the box stands upright. */ upright?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(asked);
  const [wanted, setWanted] = useState(asked);
  const [seen, setSeen] = useState(false);

  const src = loaded && film.tall && window.matchMedia(UPRIGHT).matches ? film.tall : film.src;

  useEffect(() => {
    if (!auto || !mayStart()) return;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => { setLoaded(true); setWanted(true); }, 1200);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', start);
    };
  }, [auto]);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (!wanted) return el.pause();
    const play = () => void el.play().catch(() => setWanted(false));
    if (!('IntersectionObserver' in window)) return play();
    const watch = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : el.pause()));
    watch.observe(el);
    return () => watch.disconnect();
  }, [wanted, loaded]);

  return (
    <div className={`film${auto ? ' film--auto' : ''}${wanted ? ' film--on' : ''}`}>
      <Picture photo={film.poster} sizes={sizes} tall={upright ? { when: UPRIGHT, sizes: upright } : undefined} first={auto} />
      {loaded && <video ref={video} className={seen ? 'is-seen' : undefined} src={src} muted loop playsInline aria-hidden="true" tabIndex={-1} onPlaying={() => setSeen(true)} />}
      <button type="button" className="film__button" aria-label={`${wanted ? 'Pause' : 'Play'} film: ${film.title}`} onClick={() => { setLoaded(true); setWanted(!wanted); }}>
        {wanted ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
    </div>
  );
}
