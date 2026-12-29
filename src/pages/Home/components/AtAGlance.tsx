import { HandHeart, MapPin, Medal, Users, type LucideIcon } from 'lucide-react';

const facts: { Icon: LucideIcon; term: string; text: string }[] = [
  { Icon: HandHeart, term: 'Public charitable trust', text: 'Not for profit. Accounts audited every year.' },
  { Icon: MapPin, term: 'Saha, Ambala', text: 'Our office in Haryana. The trust works across India.' },
  { Icon: Users, term: 'Boys and girls', text: 'Women, rural youth and differently-abled players too.' },
  { Icon: Medal, term: 'Two sports', text: 'Athletics and cricket, with equal weight.' },
];

/** Who we are, in one calm row. The icons are drawn once as they come into view. */
export default function AtAGlance() {
  return (
    <section className="section glance">
      <dl className="wrap glance__row" data-motion="draw">
        {facts.map(({ Icon, term, text }) => (
          <div key={term}>
            <dt><Icon aria-hidden="true" /><span>{term}</span></dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
