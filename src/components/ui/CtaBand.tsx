import Runner from '../drawings/Runner';
import Button from './Button';

export default function CtaBand({ title, text, to, label }: { title: string; text: string; to: string; label: string }) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="cta-band__text" data-motion="start">
          <h2>{title}</h2>
          <p>{text}</p>
          <Button look="cta" to={to}>{label}</Button>
        </div>
      </div>
      <div className="cta-band__art"><div data-drift="12"><Runner who="woman" echoes={2} /></div></div>
    </section>
  );
}
