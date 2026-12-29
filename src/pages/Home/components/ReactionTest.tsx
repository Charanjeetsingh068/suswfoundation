import BeatTheGun from '../../../components/play/BeatTheGun';
import SectionHeading from '../../../components/ui/SectionHeading';

export default function ReactionTest() {
  return (
    <section className="section section--deep">
      <div className="wrap split split--center">
        <SectionHeading title="Can you beat the gun?">
          Sprints are won in the blocks. Tap when it says go. Under 0.100 seconds counts as a false start.
        </SectionHeading>
        <BeatTheGun />
      </div>
    </section>
  );
}
