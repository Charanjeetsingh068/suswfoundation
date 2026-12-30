import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Picture from '../../../components/media/Picture';
import { news } from '../../../data/news';

/** A front page: the first story large, the next ones beside and below it. The whole story is the link. */
export default function Stories() {
  return (
    <ul className="stories" aria-label="News" data-motion="chalk">
      {news.map(({ slug, title, category, date, excerpt, photo }) => (
        <li key={slug} className="story">
          <div className="story__photo" data-motion="settle"><Picture photo={photo} plain /></div>
          <div className="story__text">
            <p className="story__kind">{[category, date].filter(Boolean).join(', ')}</p>
            <h3><Link to={`/news/${slug}`}>{title}</Link></h3>
            <p>{excerpt}</p>
            <p className="story__more" aria-hidden="true">Read the story <ArrowRight /></p>
          </div>
        </li>
      ))}
    </ul>
  );
}
