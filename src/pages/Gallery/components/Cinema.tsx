import { useState } from 'react';
import GroundFilm from '../../../components/media/GroundFilm';
import SectionHeading from '../../../components/ui/SectionHeading';
import { films } from '../../../data/gallery';

/** One screen and a list beside it. Picking a film plays it. */
export default function Cinema() {
  const [picked, setPicked] = useState<number>();
  const film = films[picked ?? 0];
  return (
    <section className="section">
      <div className="wrap cinema">
        <div className="cinema__side">
          <SectionHeading title="Short films">A few seconds each, without sound.</SectionHeading>
          <ul className="cinema__list" data-motion="start">
            {films.map(({ src, title, text, poster }, i) => (
              <li key={src}>
                <button type="button" aria-pressed={film.src === src} onClick={() => setPicked(i)}>
                  <img src={poster.small} alt="" width={96} height={64} loading="lazy" />
                  <span><b>{title}</b> <span>{text}</span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="cinema__screen" data-motion="settle">
          <GroundFilm key={film.src} film={film} play={picked !== undefined} sizes="(min-width: 1024px) 66vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
