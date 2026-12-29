import { publicPath } from './path';

interface SitePath {
  path: string;
  noindex?: boolean;
}

export function buildSitemap(url: string, paths: SitePath[]): string | null {
  if (!url) return null;
  const rows = paths.filter(({ noindex }) => !noindex).map(({ path }) => `  <url><loc>${url}${publicPath(path)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

export const buildRobots = (url: string) => `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`;
