import { useParams } from 'react-router-dom';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import StoryItem from '../../components/ui/StoryItem';
import { blogs, blogBySlug } from '../../data/blogs';
import { site } from '../../data/site';
import { nextStories, storyDay } from '../../utils/story';
import NotFound from '../NotFound';
import Contents from './components/Contents';
import SendOn from './components/SendOn';
import StoryBody from './components/StoryBody';
import TryIt from './components/TryIt';

export default function BlogDetail() {
  const story = blogBySlug(useParams().slug);
  if (!story) return <NotFound />;
  const { slug, title, excerpt, category, date, minutes, photo, blocks } = story;
  const publisher = { '@type': 'Organization', name: site.name };

  const others = nextStories(blogs, story, 2);
  const more = others.every(({ category }) => category === story.category) ? `More ${story.category.toLowerCase()} blogs` : 'More blogs';
  return (
    <>
      <Seo title={title} description={excerpt} jsonLd={{ '@type': 'BlogPosting', headline: title, description: excerpt, author: publisher, publisher, ...(date && { datePublished: date }) }} />
      <PageHead photo={photo} title={title} crumb={category} trail={[{ label: 'Blogs', to: '/blogs' }]}>
        <p>{[date && storyDay(date), `${minutes} min read`].filter(Boolean).join(', ')}</p>
      </PageHead>
      {/* The key begins the copied note and the marked part afresh for the next story. */}
      <section key={slug} className="section section--white">
        <div className="wrap reading">
          <div className="reading__side"><Contents story={story} /><SendOn story={story} /></div>
          <StoryBody blocks={blocks} />
          <TryIt category={category} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title={more} />
          <ul className="read-on" aria-label={more}>{others.map((next) => <StoryItem key={next.slug} story={next} />)}</ul>
        </div>
      </section>
    </>
  );
}
