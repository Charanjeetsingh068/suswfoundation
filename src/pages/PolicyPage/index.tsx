import { useLocation } from 'react-router-dom';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { policyBySlug } from '../../data/policies';
import NotFound from '../NotFound';

export default function PolicyPage() {
  const policy = policyBySlug(useLocation().pathname.split('/')[1]);
  if (!policy) return <NotFound />;
  return (
    <>
      <Seo title={policy.title} description={policy.description} noindex />
      <PageHead title={policy.title} crumb={policy.title}><p>Draft, being reviewed by the foundation.</p></PageHead>
      <section className="section section--white">
        <div className="wrap prose" data-motion="start">
          {policy.sections.map(({ heading, text }) => (
            <div key={heading}><h2>{heading}</h2><p>{text}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
