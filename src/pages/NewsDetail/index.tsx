import { Link, useParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { news, newsBySlug } from '../../data/news';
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
      <PageHead photo={item.photo} title={item.title} crumb={item.category} trail={[{ label: 'News', to: '/media' }]} />
      <article className="section section--white">
        <div className="wrap prose prose--story" data-motion="start">
          {item.body.map((text) => <p key={text}>{text}</p>)}
          <Button href={share}>Share on WhatsApp</Button>
        </div>
      </article>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Read next" />
          <ul className="read-next">{news.filter(({ slug }) => slug !== item.slug).map(({ slug, title }) => <li key={slug}><Link className="text-link" to={`/news/${slug}`}>{title}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
