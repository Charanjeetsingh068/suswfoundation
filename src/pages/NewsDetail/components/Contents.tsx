import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { NewsItem } from '../../../types';

/** A little under the place where a heading comes to rest after its link is used. */
const READING_LINE = 230;

/** The parts of the story. The one being read is marked. */
export default function Contents({ story }: { story: NewsItem }) {
  const parts = story.blocks.flatMap((block) => (block.kind === 'heading' ? [block] : []));
  const [here, setHere] = useState('');

  useEffect(() => {
    let frame = 0;
    const look = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const heads = [...document.querySelectorAll<HTMLElement>('.tale h2')];
        setHere(heads.filter((head) => head.getBoundingClientRect().top < READING_LINE).pop()?.id ?? '');
      });
    };
    window.addEventListener('scroll', look, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', look); };
  }, []);

  if (parts.length < 2) return null;
  return (
    <nav className="contents" aria-labelledby="contents-title">
      <p id="contents-title">In this story</p>
      <ol>
        {parts.map(({ id, text }) => <li key={id}><Link to={{ hash: id }} aria-current={here === id ? 'true' : undefined}>{text}</Link></li>)}
      </ol>
    </nav>
  );
}
