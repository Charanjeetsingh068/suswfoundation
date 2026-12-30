import { NavLink, useLocation } from 'react-router-dom';
import PageHead from '../../components/ui/PageHead';
import { photos } from '../../data/photos';
import Seo from '../../components/ui/Seo';
import { policies, policyBySlug } from '../../data/policies';
import NotFound from '../NotFound';

export default function PolicyPage() {
  const policy = policyBySlug(useLocation().pathname.split('/')[1]);
  if (!policy) return <NotFound />;
  return (
    <>
      <Seo title={policy.title} description={policy.description} noindex />
      <PageHead photo={photos.helmet} title={policy.title} crumb={policy.title}><p>Draft, being reviewed by the foundation.</p></PageHead>
      <section className="section section--white">
        <div className="wrap split split--policy">
          <nav className="policy-nav" aria-label="All policies">
            <ul>{policies.map(({ slug, title }) => <li key={slug}><NavLink to={`/${slug}`}>{title}</NavLink></li>)}</ul>
          </nav>
          <div className="prose" data-motion="start">
          {policy.sections.map(({ heading, text }) => (
            <div key={heading}><h2>{heading}</h2><p>{text}</p></div>
          ))}
          </div>
        </div>
      </section>
    </>
  );
}
