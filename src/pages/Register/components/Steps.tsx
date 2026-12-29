import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';

interface Props {
  names: string[];
  current: number;
  onBack: () => void;
  onNext: () => void;
  aside: ReactNode;
  children: ReactNode;
}

/** Progress, back and next, shared by both entry forms. */
export default function Steps({ names, current, onBack, onNext, aside, children }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const last = current === names.length - 1;

  useEffect(() => {
    if (first.current) first.current = false;
    else heading.current?.focus();
  }, [current]);

  return (
    <div className="entry">
      <div className="entry__form">
        <ol className="progress" aria-label="Progress">
          {names.map((name, i) => (
            <li key={name} aria-current={i === current ? 'step' : undefined} className={i <= current ? 'is-reached' : ''}>{name}</li>
          ))}
        </ol>
        <h2 ref={heading} tabIndex={-1}>{names[current]}</h2>
        <form
          className="form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!last) onNext();
          }}
        >
          {children}
          <div className="actions">
            {!last && <Button look="cta" type="submit">Next</Button>}
            {current > 0 && <Button onClick={onBack}>Back</Button>}
          </div>
        </form>
        {current === 0 && <p><Link className="text-link" to="/register">Choose a different entry</Link></p>}
      </div>
      <aside className="entry__preview" aria-label="Preview">{aside}</aside>
    </div>
  );
}
