import { expect, it } from 'vitest';
import { events } from './events';
import { photos } from './photos';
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
  Object.values(photos).forEach((photo) => {
    expect(photo.alt.length).toBeGreaterThan(10);
    expect(photo.src, photo.name).toBeTruthy();
    expect(photo.small, photo.name).toBeTruthy();
    expect(photo.srcSet, photo.name).toContain('1200w');
    expect(photo.height, photo.name).toBeGreaterThan(600);
    // Bought or our own pictures also have a file for large screens; a sample is not sharp enough for one.
    expect(photo.srcSet.includes('1920w'), photo.name).toBe(!photo.sample);
  });
});
