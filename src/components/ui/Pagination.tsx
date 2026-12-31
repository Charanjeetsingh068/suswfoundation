import { ArrowLeft, ArrowRight } from 'lucide-react';
import { pageList } from '../../utils/pages';

interface Props {
  /** What the pages hold, for screen readers. */
  label: string;
  page: number;
  pages: number;
  onTurn: (page: number) => void;
}

/** Page numbers with a way back and on. A phone shows "Page 2 of 5" in place of the numbers. */
export default function Pagination({ label, page, pages, onTurn }: Props) {
  if (pages < 2) return null;
  return (
    <nav className="pages" aria-label={label}>
      <button type="button" className="pages__step" aria-label="Previous page" disabled={page === 1} onClick={() => onTurn(page - 1)}><ArrowLeft aria-hidden="true" /><span>Previous</span></button>
      <ol>
        {pageList(page, pages).map((n, i) => (
          <li key={n ?? `gap-${i}`}>
            {n ? <button type="button" aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined} onClick={() => onTurn(n)}>{n}</button> : <span aria-hidden="true">…</span>}
          </li>
        ))}
      </ol>
      <p className="pages__place">Page {page} of {pages}</p>
      <button type="button" className="pages__step" aria-label="Next page" disabled={page === pages} onClick={() => onTurn(page + 1)}><span>Next</span><ArrowRight aria-hidden="true" /></button>
    </nav>
  );
}
