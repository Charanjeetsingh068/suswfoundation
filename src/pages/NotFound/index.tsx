import PageHead from '../../components/ui/PageHead';
import Button from '../../components/ui/Button';
import { photos } from '../../data/photos';
import Seo from '../../components/ui/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page does not exist." noindex />
      <PageHead photo={photos.ball} title="Out of bounds" crumb="Page not found">
        <p>There is no page at this address. It may have moved.</p>
        <div className="actions"><Button look="cta" to="/">Go to the home page</Button></div>
      </PageHead>
    </>
  );
}
