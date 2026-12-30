import Ball from '../drawings/Ball';
import Runner from '../drawings/Runner';
import Button from './Button';
import Words from './Words';

interface Props {
  title: string;
  text: string;
  to: string;
  label: string;
  /** What races to the line under the words. */
  art?: 'runner' | 'ball';
}

/** Last call on a page: the title and the button on white, and under them the last metres of a race. */
export default function CtaBand({ title, text, to, label, art = 'runner' }: Props) {
  return (
    <section className={`cta-band cta-band--${art}`}>
      <div className="wrap cta-band__in" data-motion="words">
        <h2><Words>{title}</Words></h2>
        <div>
          <p>{text}</p>
          <Button look="cta" to={to}>{label}</Button>
        </div>
      </div>
      <div className="cta-band__track" aria-hidden="true">
        <div data-motion="race">
          {(['woman', 'man', 'woman'] as const).map((who, i) => (
            <div key={i} className="lane"><div className="lane__go">{art === 'ball' ? <Ball /> : <Runner who={who} echoes={i === 0 ? 2 : 0} />}</div></div>
          ))}
        </div>
      </div>
    </section>
  );
}
