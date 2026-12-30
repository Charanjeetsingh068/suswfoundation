// Turns the originals into the light files the site uses. Run `npm run photos` after replacing one.
//   images/licensed  bought or our own originals, full size. Kept out of git: the repository is public.
//   images/photos    watermarked samples. A licensed file with the same name wins.
// Keep the file name; .jpg, .jpeg, .png and .webp all work.
import { copyFile, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { parse } from 'node:path';
import sharp from 'sharp';

const photos = 'src/assets/images/photos';
const videos = 'src/assets/videos';
const WIDTHS = [480, 800, 1200, 1920];
/** The upright cut, for boxes taller than they are wide. */
const TALL = 3 / 4;
const TALL_WIDTHS = [480, 800];
const LOW = 1200 / 630;
const VIDEO_LIMIT = 2.5 * 1024 * 1024;

/** Where the subject stands, as parts of the width and height: `at` for the wide cut, `tall` for the upright one. `low` is the flatter shape of a banner; the others are 3:2. */
const cuts = {
  'ball-on-the-grass': { low: true, at: [0.5, 0.62] },
  'bat-ball-and-helmet': { at: [0.5, 0.56], tall: [0.5, 0.42] },
  'batter-and-bowler': { low: true, tall: [0.5, 0.5] },
  'batter-waiting': { low: true, at: [0.4, 0.5] },
  'bowler-running-in': { low: true, at: [0.5, 0.45], tall: [0.7, 0.5] },
  'coach-and-cones': { low: true, at: [0.5, 0.45] },
  'hands-together': { low: true },
  'helmet-on-the-field': { low: true, at: [0.5, 0.72] },
  'knee-bandage': { tall: [0.42, 0.5] },
  'long-jump': { tall: [0.52, 0.5] },
  'on-the-start-line': { low: true, at: [0.5, 0.55] },
  'run-out': { low: true, at: [0.5, 0.46] },
  'running-shoes-on-grass': { at: [0.5, 0.36], tall: [0.5, 0.5] },
  'two-runners-at-sunrise': { tall: [0.6, 0.5] },
};

/** The largest part of the picture with this shape, as close to the subject as the edges allow. */
function cut({ width, height }, shape, [x, y]) {
  const w = Math.min(width, Math.round(height * shape));
  const h = Math.min(height, Math.round(width / shape));
  const place = (whole, part, at) => Math.round(Math.min(whole - part, Math.max(0, whole * at - part / 2)));
  return { left: place(width, w, x), top: place(height, h, y), width: w, height: h };
}

const isPicture = (file) => /\.(jpe?g|png|webp)$/i.test(file);
const list = async (folder) => (await readdir(folder).catch(() => [])).filter(isPicture).map((file) => ({ name: parse(file).name, path: `${folder}/${file}` }));
const licensed = await list('images/licensed');
const samples = (await list('images/photos')).filter(({ name }) => !licensed.some((one) => one.name === name));

await mkdir(photos, { recursive: true });
await mkdir(videos, { recursive: true });

// Only what is made again is cleared, so a copy of the project without the licensed originals keeps their light files.
const made = [...licensed, ...samples].map(({ name }) => name);
for (const file of await readdir(photos)) {
  if (made.includes(file.replace(/(-tall)?-\d+\.webp$/, ''))) await rm(`${photos}/${file}`);
}

async function write(path, area, name, widths, quality) {
  const base = await sharp(path).rotate().extract(area).resize(Math.max(...widths)).png({ compressionLevel: 1 }).toBuffer();
  const sizes = await Promise.all(widths.map(async (width) => {
    const { size } = await sharp(base).resize(width).webp({ quality, effort: 6, smartSubsample: true }).toFile(`${photos}/${name}-${width}.webp`);
    return `${width}: ${Math.round(size / 1024)} KB`;
  }));
  console.log(name, sizes.join(', '));
}

for (const { name, path } of [...licensed, ...samples]) {
  const own = licensed.some((one) => one.name === name);
  const { low, at = [0.5, 0.5], tall } = cuts[name] ?? {};
  const { autoOrient: size } = await sharp(path).metadata();
  await write(path, cut(size, low || !own ? LOW : 1.5, at), name, own ? WIDTHS : WIDTHS.slice(0, 3), own ? 74 : 60);
  if (own && tall) await write(path, cut(size, TALL, tall), `${name}-tall`, TALL_WIDTHS, 74);
}

// Width and height of every picture, so the page keeps its place while they load.
const shapes = {};
for (const file of (await readdir(photos)).filter((one) => /(?<!-tall)-1200\.webp$/.test(one))) {
  shapes[file.replace('-1200.webp', '')] = (await sharp(`${photos}/${file}`).metadata()).height;
}
await writeFile('src/data/photo-heights.json', `${JSON.stringify(shapes, null, 2)}\n`);

for (const file of await readdir('images/videos')) {
  if (!file.endsWith('.mp4')) continue;
  const { size } = await stat(`images/videos/${file}`);
  if (size > VIDEO_LIMIT) console.warn(`${file} is ${(size / 1024 / 1024).toFixed(1)} MB. Keep it under 2.5 MB (no sound, 10 to 15 seconds).`);
  await copyFile(`images/videos/${file}`, `${videos}/${file}`);
}
