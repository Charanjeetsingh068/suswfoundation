import { useEffect, useRef, useState } from 'react';
import FigureTabs from '../../../components/ui/FigureTabs';
import Pagination from '../../../components/ui/Pagination';
import SectionHeading from '../../../components/ui/SectionHeading';
import StoryItem from '../../../components/ui/StoryItem';
import { useReflow } from '../../../hooks/useReflow';
import type { NewsItem } from '../../../types';
import { categories } from '../../../utils/story';

const ALL = 'All';
const PAGE = 6;

/** The stories as cards in columns, by subject, with page numbers below. */
export default function FrontPage({ stories }: { stories: NewsItem[] }) {
  const [picked, pick] = useReflow(ALL);
  const [page, setPage] = useState(1);
  const turned = useRef(false);
  const head = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const of = (name: string) => (name === ALL ? stories : stories.filter(({ category }) => category === name));
  const all = of(picked);
  const shown = all.slice((page - 1) * PAGE, page * PAGE);
  const tabs = [ALL, ...categories].map((name) => ({ name, count: of(name).length })).filter(({ count }) => count > 0);

  // On a new page the reader begins at its first story, with the top of the list in view.
  useEffect(() => {
    if (!turned.current) return;
    turned.current = false;
    list.current?.querySelector('a')?.focus({ preventScroll: true });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    head.current?.scrollIntoView?.({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  }, [page]);

  const turn = (to: number) => {
    turned.current = true;
    setPage(to);
  };

  return (
    <section className="section section--white">
      <div className="wrap">
        <div className="wall-head" ref={head}>
          <SectionHeading title="Latest stories">Our events, and both sports in plain words.</SectionHeading>
          <FigureTabs tabs={tabs} picked={picked} onPick={(name) => { setPage(1); pick(name); }} />
        </div>
        <ul key={`${picked}-${page}`} ref={list} className={`story-cards flow${page > 1 ? ' story-cards--turned' : ''}`} aria-label="Stories">
          {shown.map((story) => <StoryItem key={story.slug} story={story} />)}
        </ul>
        <Pagination label="Pages of stories" page={page} pages={Math.ceil(all.length / PAGE)} onTurn={turn} />
      </div>
    </section>
  );
}
