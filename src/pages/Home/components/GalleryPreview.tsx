import PhotoWall from '../../../components/media/PhotoWall';
import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';

/** Five that Home does not show elsewhere; the rest wait in the gallery. */
const few = [photos.runOut, photos.sunrise, photos.ball, photos.waiting, photos.helmet];

export default function GalleryPreview() {
  return (
    <section className="section section--white">
      <div className="wrap gallery-preview">
        <div className="heading-row">
          <SectionHeading title="On the open ground" />
          <Button to="/gallery">Open the gallery</Button>
        </div>
        <PhotoWall photos={few} few />
      </div>
    </section>
  );
}
