import Picture from '../../../components/media/Picture';
import type { Block } from '../../../types';
import RichText from './RichText';

function Piece({ block }: { block: Block }) {
  switch (block.kind) {
    case 'heading': return <h2 id={block.id}>{block.text}</h2>;
    case 'list': return <ul className="tale__list" data-motion="start">{block.items.map((item) => <li key={item}><RichText>{item}</RichText></li>)}</ul>;
    case 'steps': return <ol className="tale__steps" data-motion="start">{block.items.map((item) => <li key={item}><p><RichText>{item}</RichText></p></li>)}</ol>;
    case 'note': return <div className="tale__note" data-motion="mark"><p><RichText>{block.text}</RichText></p></div>;
    case 'photo': return <figure className="tale__photo"><div data-motion="settle"><Picture photo={block.photo} sizes="(min-width: 1024px) 46rem, 100vw" /></div><figcaption>{block.photo.caption}</figcaption></figure>;
    default: return <p><RichText>{block.text}</RichText></p>;
  }
}

export default function StoryBody({ blocks }: { blocks: Block[] }) {
  return <article className="tale">{blocks.map((block, i) => <Piece key={i} block={block} />)}</article>;
}
