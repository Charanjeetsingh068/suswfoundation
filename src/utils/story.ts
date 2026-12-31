import type { Block, NewsItem, Photo } from '../types';

export const categories: NewsItem['category'][] = ['Foundation', 'Athletics', 'Cricket'];
const WORDS_A_MINUTE = 200;

export const minutesToRead = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).length / WORDS_A_MINUTE));

const idOf = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Turns one file of src/content/news into a story. How to write one: docs/NEWS.md.
 * A mistake stops the build and names the file, so nothing half-finished goes live.
 */
export function parseStory(slug: string, raw: string, photos: Record<string, Photo>): NewsItem {
  const wrong = (what: string): never => { throw new Error(`News file "${slug}": ${what}`); };
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw.replace(/\r\n/g, '\n').trim()) ?? wrong('it must begin with its details between two lines of ---.');
  const given = Object.fromEntries(head.split('\n').map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]));
  const need = (name: string) => given[name] || wrong(`the line "${name}:" is missing.`);
  const picture = (name: string) => photos[name] ?? wrong(`there is no photo called "${name}" in src/data/photos.ts.`);

  const category = categories.find((name) => name === need('category')) ?? wrong(`"${given.category}" is not a category. Use ${categories.join(', ')}.`);
  if (given.date && !/^\d{4}-\d{2}-\d{2}$/.test(given.date)) wrong('the date must look like 2027-01-31.');

  const blocks = body.trim().split(/\n{2,}/).map((part): Block => {
    const lines = part.split('\n').map((line) => line.trim());
    const all = (mark: RegExp) => lines.every((line) => mark.test(line));
    const strip = (mark: RegExp) => lines.map((line) => line.replace(mark, ''));
    const photo = /^!\[(\w+)\]$/.exec(part);
    if (photo) return { kind: 'photo', photo: picture(photo[1]) };
    if (part.startsWith('## ')) return { kind: 'heading', text: part.slice(3), id: idOf(part.slice(3)) };
    if (all(/^- /)) return { kind: 'list', items: strip(/^- /) };
    if (all(/^\d+\. /)) return { kind: 'steps', items: strip(/^\d+\. /) };
    if (all(/^> /)) return { kind: 'note', text: strip(/^> /).join(' ') };
    return { kind: 'text', text: lines.join(' ') };
  });

  return { slug, title: need('title'), category, date: given.date || null, order: Number(given.order ?? 99), excerpt: need('excerpt'), photo: picture(need('photo')), minutes: minutesToRead(body), blocks };
}

export const storyDay = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Newest first, then the stories without a date in their given order. */
export const inOrder = (list: NewsItem[]) => [...list].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || a.order - b.order);

/** The same subject first. */
export function nextStories(list: NewsItem[], read: NewsItem, count: number): NewsItem[] {
  const others = list.filter(({ slug }) => slug !== read.slug);
  return [...others.filter(({ category }) => category === read.category), ...others.filter(({ category }) => category !== read.category)].slice(0, count);
}
