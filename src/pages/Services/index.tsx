import { Link } from 'react-router-dom';
import Picture from '../../components/media/Picture';
import Button from '../../components/ui/Button';
import CheckList from '../../components/ui/CheckList';
import CtaBand from '../../components/ui/CtaBand';
import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { photos } from '../../data/photos';
import { askSteps, services } from '../../data/services';
import { contactLink } from '../../data/topics';

/** The subject the contact form opens with; the rest are support for a player. */
const topicFor: Record<string, string> = { competitions: 'athletics', coaching: 'other', community: 'other' };

export default function Services() {
  return (
    <>
      <Seo />
      <PageHead photo={photos.coach} title="What we do for players" crumb="Services">
        <p>From a first race to the way back after an injury, and how to ask for it.</p>
      </PageHead>
      <nav className="jump" aria-label="Services on this page">
        <ul className="wrap">{services.map(({ slug, title }) => <li key={slug}><Link to={`/services#${slug}`}>{title}</Link></li>)}</ul>
      </nav>
      <section className="section section--white" aria-label="Our services">
        <div className="wrap service-list">
          {services.map(({ slug, title, intro, includes, whoFor, photo }) => (
            <article key={slug} id={slug} className="service">
              <div className="service__photo" data-motion="settle"><Picture photo={photo} sizes="(min-width: 1024px) 46vw, 100vw" /></div>
              <div className="service__text">
                <h2>{title}</h2>
                <p>{intro}</p>
                <CheckList items={includes} />
                <p className="service__who"><b>For:</b> {whoFor}</p>
                <Button to={contactLink(topicFor[slug] ?? 'support')}>Ask about this</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="How to ask for help">What we can give depends on the funds the trust has, so we always tell you first what is possible.</SectionHeading>
          <RunOrder steps={askSteps} label="How to ask for help" />
          <p className="after"><Link className="text-link" to="/faq">Questions people ask us</Link></p>
        </div>
      </section>
      <CtaBand title="Tell us what you need" text="Call, write or visit our office in Saha, Ambala." to="/contact#form" label="Contact us" />
    </>
  );
}
