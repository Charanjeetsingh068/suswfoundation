import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Ball from '../../../components/drawings/Ball';
import Runner from '../../../components/drawings/Runner';
import Wicket from '../../../components/drawings/Wicket';
import { images } from '../../../data/images';
import { news } from '../../../data/news';
import type { NewsItem } from '../../../types';

const { logo } = images;
const pictures: Record<NewsItem['picture'], ReactNode> = {
  sports: (
    <>
      <div className="story__half story__half--track"><Runner who="man" echoes={2} /></div>
      <div className="story__half story__half--pitch"><Ball /><Wicket /></div>
    </>
  ),
  emblem: <img src={logo.src} width={logo.width} height={logo.height} alt="" loading="lazy" />,
};

/** A front page: the first story large, the next ones beside and below it. The whole story is the link. */
export default function Stories() {
  return (
    <ul className="stories" aria-label="News" data-motion="chalk">
      {news.map(({ slug, title, category, date, excerpt, picture }) => (
        <li key={slug} className="story">
          <div className={`story__art story__art--${picture}`} aria-hidden="true">{pictures[picture]}</div>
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
