import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { pageMeta, type PageMeta } from '../../data/seo';
import { site } from '../../data/site';
import { publicPath, trimSlash } from '../../utils/path';

interface Props extends Partial<PageMeta> {
  jsonLd?: object;
}

export default function Seo({ jsonLd, ...given }: Props) {
  const pathname = trimSlash(useLocation().pathname);
  const meta = { ...pageMeta[pathname], ...given };
  const title = pathname === '/' ? meta.title : `${meta.title} | ${site.shortName}`;
  const url = site.url && `${site.url}${publicPath(pathname)}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={meta.description} />
      <meta name="twitter:card" content="summary_large_image" />
      {meta.noindex && <meta name="robots" content="noindex" />}
      {url && !meta.noindex && <link rel="canonical" href={url} />}
      {url && <meta property="og:url" content={url} />}
      {url && <meta property="og:image" content={`${site.url}/share.jpg`} />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', ...jsonLd })}</script>}
    </Helmet>
  );
}
