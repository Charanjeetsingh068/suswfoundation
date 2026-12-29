import { expect, it } from 'vitest';
import { buildRobots, buildSitemap } from './sitemap';

const paths = [{ path: '/' }, { path: '/events' }, { path: '/privacy', noindex: true }];

it('lists indexable pages with the full address', () => {
  const xml = buildSitemap('https://site.test', paths)!;
  expect(xml).toContain('<loc>https://site.test/</loc>');
  expect(xml).toContain('<loc>https://site.test/events/</loc>');
  expect(xml).not.toContain('privacy');
});
it('is not made without a domain', () => {
  expect(buildSitemap('', paths)).toBeNull();
  expect(buildRobots('')).not.toContain('Sitemap');
  expect(buildRobots('https://site.test')).toContain('Sitemap: https://site.test/sitemap.xml');
});
