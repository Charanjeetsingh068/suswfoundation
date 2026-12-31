import { inOrder, parseStory } from '../utils/story';
import { photos } from './photos';

/** Every file in src/content/news is a story. Its file name is its address. How to add one: docs/NEWS.md. */
const files = import.meta.glob<string>('../content/news/*.md', { eager: true, import: 'default', query: '?raw' });

export const news = inOrder(Object.entries(files).map(([path, raw]) => parseStory(path.split('/').pop()!.replace('.md', ''), raw, photos)));
export const newsBySlug = (slug?: string) => news.find((item) => item.slug === slug);
