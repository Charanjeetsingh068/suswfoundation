import { Link } from 'react-router-dom';
import Picture from '../../components/media/Picture';
import AskPanel from '../../components/ui/AskPanel';
import Button from '../../components/ui/Button';
import CheckList from '../../components/ui/CheckList';
import CtaBand from '../../components/ui/CtaBand';
import Faq from '../../components/ui/Faq';
import PageHead from '../../components/ui/PageHead';
import RunOrder from '../../components/ui/RunOrder';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { askSteps, generalQuestions, services } from '../../data/services';
import { contactLink } from '../../data/topics';

/** The subject the contact form opens with; the rest are support for a player. */
const topicFor: Record<string, string> = { competitions: 'athletics', coaching: 'other', community: 'other' };

export default function Services() {
  return (
    <>
      <Seo />
      <PageHead
        art="relay"
        title="What we do for players"
        crumb="Services"
        facts={[['Compete', 'meets and tournaments'], ['Train', 'camps and workshops'], ['Get support', 'kit, travel, scholarships'], ['Recover', 'help after injury']]}
      >
        <p>From a first race to the way back after an injury. This is the work our trust deed sets us, and how to ask for it.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap split split--services">
          <nav className="policy-nav" aria-label="Services on this page">
            <ul>{services.map(({ slug, title }) => <li key={slug}><Link to={`/services#${slug}`}>{title}</Link></li>)}</ul>
          </nav>
          <div className="service-list">
            {services.map(({ slug, title, intro, includes, whoFor, photo }) => {
              const topic = topicFor[slug] ?? 'support';
              return (
                <article key={slug} id={slug} className="service">
                  <div className="service__photo" data-motion="settle"><Picture photo={photo} sizes="(min-width: 1024px) 32vw, 100vw" /></div>
                  <div className="service__text">
                    <h2>{title}</h2>
                    <p className="service__intro">{intro}</p>
                    <h3>What it includes</h3>
                    <CheckList items={includes} />
                    <h3>Who it is for</h3>
                    <p>{whoFor}</p>
                    <Button to={contactLink(topic)}>Ask about this</Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHeading title="How to ask for help">What we can give depends on the funds the trust has, so we always tell you first what is possible.</SectionHeading>
          <RunOrder steps={askSteps} label="How to ask for help" />
        </div>
      </section>
      <section className="section" id="questions">
        <div className="wrap split split--ask">
          <div>
            <SectionHeading title="Common questions" />
            <AskPanel />
          </div>
          <Faq items={generalQuestions} />
        </div>
      </section>
      <CtaBand title="Tell us what you need" text="Call, write or visit our office in Saha, Ambala." to="/contact#form" label="Contact us" />
    </>
  );
}
