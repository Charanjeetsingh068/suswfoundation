import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos, videos } from '../../data/gallery';
import PhotoGrid from './components/PhotoGrid';
import Stories from './components/Stories';
import VideoList from './components/VideoList';

/** Empty frames, one for each thing there will be to photograph. */
const frames = ['100 m', '200 m', 'Long jump', 'Cricket'];

export default function Media() {
  return (
    <>
      <Seo />
      <PageHead art="camera" title="News and gallery" crumb="News">
        <p>Announcements now. Photos and films from the ground once we have played.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="News" />
          <Stories />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Photos" />
          {photos.length ? <PhotoGrid photos={photos} /> : (
            <>
              <ul className="frames" data-motion="shutter" aria-hidden="true">{frames.map((name) => <li key={name}>{name}</li>)}</ul>
              <p className="notice">We publish photos from the ground after each event.</p>
            </>
          )}
        </div>
      </section>
      {videos.length > 0 && (
        <section className="section section--white">
          <div className="wrap"><SectionHeading title="Videos" /><VideoList videos={videos} /></div>
        </section>
      )}
    </>
  );
}
