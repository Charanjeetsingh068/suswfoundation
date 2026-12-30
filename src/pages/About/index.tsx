import CtaBand from '../../components/ui/CtaBand';
import Facts from '../../components/ui/Facts';
import InfoRows from '../../components/ui/InfoRows';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { aims } from '../../data/legacy';
import { addressLine, site } from '../../data/site';
import Documents from './components/Documents';
import LifeDates from './components/LifeDates';
import TeamList from './components/TeamList';

export default function About() {
  return (
    <>
      <Seo />
      <PageHead
        art="portrait"
        title="The legacy of Shaheed Udham Singh"
        crumb="About"
        facts={[['Public trust', 'not for profit'], ['Ambala', 'where it was founded'], ['All of India', 'area of work'], ['Yearly audit', 'required by our deed']]}
      >
        <p>He waited twenty-one years to answer for Jallianwala Bagh. We carry his name onto the sports field.</p>
      </PageHead>
      <LifeDates />
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="What we set out to do">These aims come from our trust deed, and cover the whole of India.</SectionHeading>
          <InfoRows items={aims} />
        </div>
      </section>
      <TeamList />
      <section className="section section--mown">
        <div className="wrap split">
          <SectionHeading title="The trust on paper">Straight from the deed.</SectionHeading>
          <div className="paper"><Facts
            rows={[
              ['Name', site.name],
              ['Type', 'Public charitable trust, not for profit'],
              ['Founded', 'Ambala, 2026'],
              ['Regd. No.', site.regdNo],
              ['Area of work', 'All of India'],
              ['Accounts', 'The deed requires a yearly audit by a chartered accountant'],
              ['Office', addressLine],
            ]}
          /></div>
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Trust documents">What we can show today, and what is still to come.</SectionHeading>
          <Documents />
        </div>
      </section>
      <CtaBand title="Join us at the ground" text="See what we can do for a player, a parent or a team." to="/services" label="See our services" />
    </>
  );
}
