import Button from '../../components/ui/Button';
import CtaBand from '../../components/ui/CtaBand';
import Duo from '../../components/ui/Duo';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { news } from '../../data/news';
import { photos } from '../../data/photos';
import { site } from '../../data/site';
import { whatsappLink } from '../../utils/whatsapp';
import FrontPage from './components/FrontPage';

export default function Media() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.paper} title="News from the foundation" crumb="News">
        <p>What we are organising, and the rules of both sports in plain words.</p>
      </PageHead>
      <FrontPage stories={news} />
      <Duo photo={photos.phonePark} flip>
        <SectionHeading title="What should we explain next?">A rule you never understood, or a story from your own ground. Tell us, and we may write about it.</SectionHeading>
        <Button href={whatsappLink(site.whatsapp, 'Hello, I have an idea for a story on your News page: ') ?? `mailto:${site.email}`}>Send your idea on WhatsApp</Button>
      </Duo>
      <CtaBand title="Read enough? Come and play" text="See the athletics meet and the cricket tournament." to="/events" label="See the events" />
    </>
  );
}
