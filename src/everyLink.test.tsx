import { cleanup } from '@testing-library/react';
import { expect, it } from 'vitest';
import { offers } from './data/offers';
import { allPaths } from './data/seo';
import { topics } from './data/topics';
import { events } from './data/events';
import { renderApp } from './test/renderApp';

/** Every link and button of every page: inside the site it must reach a page, and the part or the subject it names. */
it('has no link that leads nowhere', () => {
  const ids = new Map<string, Set<string>>();
  const links: { on: string; href: string | null; text: string }[] = [];
  for (const { path } of [...allPaths, { path: '/no-such-page' }]) {
    const { container } = renderApp(path);
    ids.set(path, new Set([...container.querySelectorAll('[id]')].map(({ id }) => id)));
    container.querySelectorAll('a:not([aria-hidden="true"], [aria-hidden="true"] *)').forEach((a) => links.push({ on: path, href: a.getAttribute('href'), text: a.textContent || a.getAttribute('aria-label') || a.querySelector('img')?.alt || '' }));
    cleanup();
  }
  const subjects: Record<string, string[]> = { about: topics.map(({ id }) => id), way: offers.map(({ id }) => id), for: events.map(({ slug }) => slug) };
  const broken = links.filter(({ on, href, text }) => {
    if (!href || !text.trim()) return true;
    if (/^(https:\/\/|tel:\+|mailto:.+@)/.test(href)) return false;
    if (/\.(pdf|webp|jpg)$/.test(href)) return false;
    const url = new URL(href, `https://site${on}`);
    const there = ids.get(url.pathname);
    if (!there || (url.hash && !there.has(url.hash.slice(1)))) return true;
    return [...url.searchParams].some(([key, value]) => !subjects[key]?.includes(value));
  });
  expect(links.length).toBeGreaterThan(500);
  expect([...new Set(broken.map(({ on, href, text }) => `${on}: "${text}" -> ${href}`))]).toEqual([]);
}, 60_000);
