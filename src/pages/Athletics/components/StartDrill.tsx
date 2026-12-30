import Picture from '../../../components/media/Picture';
import BeatTheGun from '../../../components/play/BeatTheGun';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';

/** The reaction test beside the blocks they are about. */
export default function StartDrill() {
  return (
    <section className="drill section--navy">
      <div className="drill__main">
        <SectionHeading title="Practise your start">How fast do you react to the starting gun? Try it here.</SectionHeading>
        <BeatTheGun />
      </div>
      <div className="drill__photo" data-motion="settle"><Picture photo={photos.blocks} sizes="(min-width: 1024px) 60vw, 110vw" /></div>
    </section>
  );
}
