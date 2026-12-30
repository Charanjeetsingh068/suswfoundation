// Turns every page into a ready HTML file, so search engines and WhatsApp previews see full content.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { allPaths, buildRobots, buildSitemap, render, samples, site } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const page = (path) => {
  const { html, head } = render(path);
  return template.replace('<!--app-head-->', () => head).replace('<!--app-html-->', () => html);
};

for (const { path } of allPaths) {
  const folder = path === '/' ? 'dist' : `dist${path}`;
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/index.html`, page(path));
}
await writeFile('dist/404.html', page('/404'));
await writeFile('dist/robots.txt', buildRobots(site.url));

const sitemap = buildSitemap(site.url, allPaths);
if (sitemap) await writeFile('dist/sitemap.xml', sitemap);
else console.warn('No domain in src/data/site.ts: sitemap.xml and canonical links were left out.');

if (/0{5}/.test(site.phone) || site.email.endsWith('@example.com')) console.warn('DUMMY phone or email in src/data/site.ts: replace before going live.');

if (samples.length) console.warn(`${samples.length} SAMPLE photos with a watermark: replace them before going live (docs/PHOTOS.md).`);

await rm('dist-ssr', { recursive: true });
console.log(`${allPaths.length} pages written.`);
