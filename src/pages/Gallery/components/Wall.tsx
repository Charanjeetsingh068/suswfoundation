import PhotoWall from '../../../components/media/PhotoWall';
import FigureTabs from '../../../components/ui/FigureTabs';
import SectionHeading from '../../../components/ui/SectionHeading';
import { albums, photos, samples } from '../../../data/gallery';
import { useReflow } from '../../../hooks/useReflow';

const ALL = 'All';
const of = (name: string) => (name === ALL ? photos : photos.filter(({ album }) => album === name));

/** Every photo. When an album is picked, the pictures that stay travel to their new place. */
export default function Wall() {
  const [album, pick] = useReflow(ALL);
  return (
    <section className="section section--white">
      <div className="wrap">
        <div className="wall-head">
          <SectionHeading title="Photo gallery">Pick a sport, then tap a picture to see it large.</SectionHeading>
          <FigureTabs tabs={[ALL, ...albums].map((name) => ({ name, count: of(name).length }))} picked={album} onPick={pick} />
        </div>
        <PhotoWall key={album} photos={of(album)} flow />
        {samples.length > 0 && <p className="wall__note">Pictures marked “Sample photo” show the kind of day we plan. Our own photos from the ground take their place.</p>}
      </div>
    </section>
  );
}
