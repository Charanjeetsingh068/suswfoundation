import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';

const uses = ['Kit and equipment', 'Coaching', 'Travel to events', 'Help after an injury'];

/** For visitors who want to give, not to play: one line of words, what it pays for, and one button. */
export default function SupportStrip() {
  return (
    <section className="section section--white support" aria-label="Support a player">
      <div className="wrap"><div className="support__in" data-motion="quiet">
        <SectionHeading title="Support a player">Sponsor an event or help one player. We tell you what it will pay for before you give.</SectionHeading>
        <ul className="support__uses">{uses.map((use) => <li key={use}>{use}</li>)}</ul>
        <Button to="/get-involved">How to support</Button>
      </div></div>
    </section>
  );
}
