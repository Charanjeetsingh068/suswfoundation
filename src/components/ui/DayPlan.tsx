import type { Photo, SportEvent } from '../../types';
import CheckList from './CheckList';
import Duo from './Duo';
import RunOrder from './RunOrder';
import SectionHeading from './SectionHeading';

/** The day at the ground: the steps on one line, then what to pack beside a photograph. */
export default function DayPlan({ title, event, photo }: { title: string; event: SportEvent; photo: Photo }) {
  return (
    <>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title={title}>A guide to the day. We confirm the details when we reply to your entry.</SectionHeading>
          <RunOrder steps={event.order} label={title} />
        </div>
      </section>
      <Duo photo={photo} flip>
        <SectionHeading title="What to bring" />
        <CheckList items={event.bring} />
      </Duo>
    </>
  );
}
