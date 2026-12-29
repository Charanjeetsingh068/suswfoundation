import Facts from '../../components/ui/Facts';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { aims } from '../../data/legacy';
import { addressLine, site } from '../../data/site';
import LifeDates from './components/LifeDates';
import TeamList from './components/TeamList';

export default function About() {
  return (
    <>
      <Seo />
      <PageHead art="portrait" title="The legacy of Shaheed Udham Singh" crumb="About">
        <p>He waited twenty-one years to answer for Jallianwala Bagh. We carry his name onto the sports field.</p>
      </PageHead>
      <LifeDates />
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="What we set out to do">These aims come from our trust deed, and cover the whole of India.</SectionHeading>
          <ul className="aims" data-motion="start">
            {aims.map(({ title, text }) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <TeamList />
      <section className="section section--white">
        <div className="wrap split">
          <SectionHeading title="The trust on paper" />
          <Facts
            rows={[
              ['Name', site.name],
              ['Type', 'Public charitable trust, not for profit'],
              ['Deed made', 'Ambala, 26 February 2026'],
              ['Regd. No.', site.regdNo],
              ['Area of work', 'All of India'],
              ['Accounts', 'Audited every year by a chartered accountant, as the deed requires'],
              ['Office', addressLine],
            ]}
          />
        </div>
      </section>
    </>
  );
}
