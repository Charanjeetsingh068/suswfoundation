import { expect, it } from 'vitest';
import { events } from './events';
import { photos } from './gallery';
import { athleticsResults, cricketFixtures } from './results';
import { allPaths, pageMeta } from './seo';

it('has no repeated page address', () => {
  const paths = allPaths.map(({ path }) => path);
  expect(new Set(paths).size).toBe(paths.length);
});
it('has a unique title and a full-length description for every main page', () => {
  const metas = Object.values(pageMeta);
  expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
  metas.forEach((m) => {
    expect(m.description.length).toBeGreaterThan(70);
    expect(m.description.length).toBeLessThanOrEqual(160);
  });
});
it('links every result to a real event', () => {
  const slugs = events.map((event) => event.slug);
  [...athleticsResults, ...cricketFixtures].forEach((row) => expect(slugs).toContain(row.eventSlug));
});
it('describes every photo', () => {
  photos.forEach((photo) => expect(photo.alt.length).toBeGreaterThan(10));
});
