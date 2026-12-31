import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { NewsItem } from '../../types';
import { storyDay } from '../../utils/story';
import Picture from '../media/Picture';

/** One story in a list. The whole piece is the link. */
export default function StoryItem({ story }: { story: NewsItem }) {
  const { slug, title, category, date, excerpt, minutes, photo } = story;
  return (
    <li className="story" style={{ '--shot': `story-${slug}` } as CSSProperties} data-motion="press">
      <div className="story__photo"><Picture photo={photo} plain sizes="(min-width: 1024px) 50vw, 100vw" /></div>
      <div className="story__text">
        <p className="story__kind"><b>{category}</b> <span>{[date && storyDay(date), `${minutes} min read`].filter(Boolean).join(', ')}</span></p>
        <h3><Link to={`/news/${slug}`}>{title}</Link></h3>
        <p className="story__line">{excerpt}</p>
        <span className="story__go" aria-hidden="true">Read the story <ArrowRight /></span>
      </div>
    </li>
  );
}
