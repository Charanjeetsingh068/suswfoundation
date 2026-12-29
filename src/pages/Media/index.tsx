import { Link } from 'react-router-dom';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos, videos } from '../../data/gallery';
import { news } from '../../data/news';
import PhotoGrid from './components/PhotoGrid';
import VideoList from './components/VideoList';

export default function Media() {
  return (
    <>
      <Seo />
      <PageHead art="camera" title="News and gallery" crumb="News" />
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="News" />
          <ul className="news-list">
            {news.map(({ slug, title, category, date, excerpt }) => (
              <li key={slug}>
                <h3><Link to={`/news/${slug}`}>{title}</Link></h3>
                <p>{excerpt}</p>
                <p className="muted">{[category, date].filter(Boolean).join(', ')}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Photos" />
          {photos.length ? <PhotoGrid photos={photos} /> : <p className="empty">Photos from the ground go up here after the events.</p>}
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
