import { Fragment } from 'react';
import Ball from '../drawings/Ball';
import Runner from '../drawings/Runner';
import Button from './Button';
import { lanes } from './lanes';

interface Props {
  title: string;
  text: string;
  to: string;
  label: string;
  /** What races behind the words. */
  art?: 'runner' | 'ball';
}

/** Last call on a page. The title is the race: each part has a lane of its own and runs in at its own speed, up to the finish line. */
export default function CtaBand({ title, text, to, label, art = 'runner' }: Props) {
  return (
    <section className={`cta-band cta-band--${art}`}>
      <h2 className="cta-band__lanes" data-motion="race">
        {lanes(title).map((words, i) => (
          <Fragment key={words}>
            {i > 0 && ' '}
            <span className="lane">
              <span className="lane__no" aria-hidden="true" />
              <span className="lane__go">
                <span className="lane__words">{words}</span>
                <span className="lane__art" aria-hidden="true">{art === 'ball' ? <Ball /> : <Runner who={i % 2 ? 'man' : 'woman'} echoes={i === 0 ? 2 : 0} />}</span>
              </span>
            </span>
          </Fragment>
        ))}
      </h2>
      <div className="cta-band__finish">
        <span className="finish" aria-hidden="true" />
        <div data-motion="start">
          <p>{text}</p>
          <Button look="cta" to={to}>{label}</Button>
        </div>
      </div>
    </section>
  );
}
