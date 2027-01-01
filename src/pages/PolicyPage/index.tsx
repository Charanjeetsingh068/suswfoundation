import { NavLink, useLocation } from 'react-router-dom';
import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { policies, policyBySlug } from '../../data/policies';
import { contactLink } from '../../data/topics';
import NotFound from '../NotFound';

/** One policy: the short answer first and large, then its rules line by line. The other policies stay one tap away. */
export default function PolicyPage() {
  const policy = policyBySlug(useLocation().pathname.split('/')[1]);
  if (!policy) return <NotFound />;
  const { title, description, short, sections } = policy;
  return (
    <>
      <Seo title={title} description={description} noindex />
      <PageHead photo={photos.helmet} title={title} crumb={title}><p>{description}</p></PageHead>
      <nav className="policy-nav" aria-label="All policies">
        <ul className="wrap">{policies.map((one) => <li key={one.slug}><NavLink to={`/${one.slug}`}>{one.title}</NavLink></li>)}</ul>
      </nav>
      <section className="section section--white">
        <div className="wrap policy">
          <p className="policy__short">{short}</p>
          <dl className="policy__rules" key={title} data-motion="start">
            {sections.map(({ heading, text }) => <div key={heading}><dt><h2>{heading}</h2></dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>
      <CtaBand title="Is something not clear?" text="Ask us. We answer on WhatsApp, by phone or by email." to={contactLink('other')} label="Ask us" />
    </>
  );
}
