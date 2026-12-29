import EnquiryForm from '../../components/ui/EnquiryForm';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import Packages from './components/Packages';
import Support from './components/Support';

export default function GetInvolved() {
  return (
    <>
      <Seo />
      <PageHead art="jersey" title="Sponsor or support us" crumb="Get involved">
        <p>Put your name on an event, or help a player get to the start line.</p>
      </PageHead>
      <Packages />
      <Support />
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="Talk to us">Tell us what you have in mind.</SectionHeading>
          <EnquiryForm purpose="Sponsorship" />
        </div>
      </section>
    </>
  );
}
