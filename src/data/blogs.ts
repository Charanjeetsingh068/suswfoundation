import { inOrder, parseStory } from '../utils/story';
import { photos } from './photos';

/** Every file in src/content/blogs is a story. Its file name is its address. How to add one: docs/BLOGS.md. */
const files = import.meta.glob<string>('../content/blogs/*.md', { eager: true, import: 'default', query: '?raw' });

export const blogs = inOrder(Object.entries(files).map(([path, raw]) => parseStory(path.split('/').pop()!.replace('.md', ''), raw, photos)));
export const blogBySlug = (slug?: string) => blogs.find((item) => item.slug === slug);
