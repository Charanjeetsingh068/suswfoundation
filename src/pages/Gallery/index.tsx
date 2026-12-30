import { useState } from 'react';
import GroundFilm from '../../components/media/GroundFilm';
import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { albums, films, photos, samples } from '../../data/gallery';
import { photos as all } from '../../data/photos';
import PhotoWall from '../../components/media/PhotoWall';

const VIDEOS = 'Videos';
const filters = ['All', ...albums, VIDEOS];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? photos : photos.filter(({ album }) => album === filter);

  return (
    <>
      <Seo />
      <PageHead photo={all.maidan} title="Gallery" crumb="Gallery">
        <p>Races, matches and the open grounds they are played on.</p>
      </PageHead>
      <section className="section section--white" aria-label="Photos and videos">
        <div className="wrap">
          <div className="filter" role="group" aria-label="Show">
            {filters.map((name) => <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>{name}</button>)}
          </div>
          {samples.length > 0 && <p className="wall__note">Pictures marked “Sample photo” show the kind of day we plan. Our own photos from the ground take their place.</p>}
          {filter !== VIDEOS && <PhotoWall key={filter} photos={shown} />}
          {(filter === 'All' || filter === VIDEOS) && (
            <ul className="films" aria-label="Videos">
              {films.map((film) => <li key={film.src}><GroundFilm film={film} sizes="100vw" /><p>{film.title}</p></li>)}
            </ul>
          )}
        </div>
      </section>
      <CtaBand title="Be in the next one" text="Enter as an athlete or bring your cricket team." to="/register" label="Register now" />
    </>
  );
}
