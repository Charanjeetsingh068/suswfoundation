import EnquiryForm from '../../components/ui/EnquiryForm';
import Facts from '../../components/ui/Facts';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { addressLine, site } from '../../data/site';
import { orTba } from '../../utils/format';
import OfficeMap from './components/OfficeMap';

export default function Contact() {
  return (
    <>
      <Seo />
      <PageHead art="pin" title="Contact the foundation" crumb="Contact" />
      <section className="section section--mown">
        <div className="wrap split">
          <div>
            <SectionHeading title="Our office" />
            <Facts
              rows={[
                ['Address', addressLine],
                ['Phone', orTba(site.phone)],
                ['WhatsApp', site.whatsapp ? `+${site.whatsapp}` : 'TBA'],
                ['Email', orTba(site.email)],
                ['Office hours', orTba(site.officeHours)],
              ]}
            />
            <OfficeMap />
          </div>
          <div>
            <SectionHeading title="Send a message" />
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
