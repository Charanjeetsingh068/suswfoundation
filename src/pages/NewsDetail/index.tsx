import { useParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import EventRow from '../../components/ui/EventRow';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { events } from '../../data/events';
import { newsBySlug } from '../../data/news';
import { site } from '../../data/site';
import NotFound from '../NotFound';

export default function NewsDetail() {
  const item = newsBySlug(useParams().slug);
  if (!item) return <NotFound />;

  const share = `https://wa.me/?text=${encodeURIComponent(`${item.title}\n${item.excerpt}${site.url && `\n${site.url}/news/${item.slug}`}`)}`;
  return (
    <>
      <Seo
        title={item.title}
        description={item.excerpt}
        jsonLd={item.date ? { '@type': 'NewsArticle', headline: item.title, datePublished: item.date, publisher: { '@type': 'Organization', name: site.name } } : undefined}
      />
      <PageHead art="track" title={item.title} crumb={item.title} trail={[{ label: 'News', to: '/media' }]} />
      <article className="section section--white">
        <div className="wrap prose prose--story" data-motion="start">
          {item.body.map((text) => <p key={text}>{text}</p>)}
          <Button href={share}>Share on WhatsApp</Button>
        </div>
      </article>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Our events" />
          <ol className="tickets" data-motion="start">{events.map((event) => <EventRow key={event.slug} event={event} />)}</ol>
        </div>
      </section>
    </>
  );
}
