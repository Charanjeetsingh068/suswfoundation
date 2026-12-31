import { Link } from 'react-router-dom';

/** **Strong words** and [links](/events) inside a line of a story. */
export default function RichText({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) return link[2].startsWith('/') ? <Link key={i} to={link[2]}>{link[1]}</Link> : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
        return part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : part;
      })}
    </>
  );
}
