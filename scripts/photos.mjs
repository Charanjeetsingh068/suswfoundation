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
/** Banners also get the size a common phone asks for, so that it need not load the 1200 one. */
const PHONE_BANNER = 1040;
/** The upright cut, for boxes taller than they are wide. */
const TALL = 3 / 4;
const TALL_WIDTHS = [480, 800];
const LOW = 1200 / 630;
const VIDEO_LIMIT = 2.5 * 1024 * 1024;

/** Where the subject stands, as parts of the width and height: `at` for the wide cut, `tall` for the upright one. `low` is the flatter shape of a banner; the others are 3:2. `skip` is a part at the top to leave out, `flip` mirrors the picture, `zoom` how much of the picture to keep around the subject, `quality` a lighter file where the picture is heavy. */
const cuts = {
  'cricket-from-above': { low: true },
  'runners-and-shadows': { low: true, quality: 46 }, // grass all over: heavy, and the film soon covers it
  'matches-on-the-maidan': { low: true, at: [0.5, 0.62] },
  'ball-in-hand': { low: true, at: [0.5, 0.5] },
  'on-the-stand': { low: true, at: [0.5, 0.5] },
  'back-to-the-crease': { at: [0.46, 0.55], zoom: 0.8 },
  'ball-past-the-bat': { at: [0.55, 0.5] },
  'captain-on-one-knee': { at: [0.5, 0.48], tall: [0.5, 0.62] },
  'seam-in-the-fingers': { at: [0.42, 0.66], zoom: 0.72 }, // without the crest of another academy on the shirt
  'ball-on-the-grass': { low: true, at: [0.5, 0.62] },
  'bat-ball-and-helmet': { at: [0.5, 0.56], tall: [0.5, 0.42] },
  'batter-and-bowler': { low: true, tall: [0.5, 0.5] },
  'batter-at-the-crease': { at: [0.5, 0.5] },
  'batter-at-the-stumps': { low: true, at: [0.5, 0.405] },
  'phone-in-the-stands': { low: true, at: [0.5, 0.42] },
  'phone-on-the-field': { at: [0.5, 0.5] },
  'trophy-in-the-air': { low: true, at: [0.5, 0.45] },
  'ground-at-night': { at: [0.5, 0.55] },
  'runner-catching-breath': { at: [0.4, 0.62], zoom: 0.72 },
  'tying-the-laces': { at: [0.52, 0.62], zoom: 0.8 },
  'reading-on-the-grass': { low: true, at: [0.5, 0.61] },
  'set-in-the-blocks': { at: [0.5, 0.5] },
  'mark-in-the-sand': { at: [0.5, 0.5] },
  'arms-out-warm-up': { at: [0.5, 0.5] },
  'boy-with-a-ball': { at: [0.5, 0.5] },
  'three-on-the-road': { at: [0.5, 0.5] },
  'hands-at-the-line': { at: [0.5, 0.5] },
  'ball-into-the-gloves': { at: [0.5, 0.5] },
  'phone-in-the-park': { at: [0.5, 0.5] },
  'notebook-on-the-grass': { at: [0.5, 0.5] },
  'laughing-before-the-game': { low: true, at: [0.5, 0.44] },
  'front-foot-defence': { low: true, at: [0.5, 0.45] },
  'batter-waiting': { low: true, at: [0.4, 0.5] },
  'bowler-running-in': { low: true, at: [0.5, 0.45], tall: [0.7, 0.5] },
  'coach-and-cones': { low: true, at: [0.5, 0.45] },
  'cricket-in-the-lane': { tall: [0.52, 0.5] },
  'girl-on-the-trail': { tall: [0.68, 0.5] },
  'girl-on-the-line': { at: [0.55, 0.55], tall: [0.56, 0.5] },
  'hands-together': { low: true, skip: 0.16 }, // white sun glare, which ran into the white header
  'helmet-on-the-field': { low: true, at: [0.5, 0.72] },
  'knee-bandage': { tall: [0.42, 0.5] },
  'long-jump': { tall: [0.52, 0.5] },
  'on-the-start-line': { low: true, at: [0.5, 0.55] },
  'over-the-pit': { at: [0.4, 0.5], zoom: 0.84 },
  'ready-on-the-track': { at: [0.58, 0.6], zoom: 0.84 },
  'run-out': { low: true, at: [0.5, 0.46] },
  'runner-holding-his-knee': { at: [0.55, 0.33], zoom: 0.69 },
  'running-shoes-on-grass': { at: [0.5, 0.36], tall: [0.5, 0.5] },
  'two-brothers': { tall: [0.5, 0.5] },
  'two-runners-at-sunrise': { tall: [0.6, 0.5] },
};

/** The largest part of the picture with this shape, as close to the subject as the edges allow. */
function cut({ width, height: full }, shape, [x, y], skip = 0, zoom = 1) {
  const above = Math.round(full * skip);
  const height = full - above;
  const w = Math.round(Math.min(width, height * shape) * zoom);
  const h = Math.round(Math.min(height, width / shape) * zoom);
  const place = (whole, part, at) => Math.round(Math.min(whole - part, Math.max(0, whole * at - part / 2)));
  return { left: place(width, w, x), top: above + place(height, h, y), width: w, height: h };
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

async function write(path, area, name, widths, quality, flip = false) {
  const base = await sharp(path).rotate().extract(area).flop(flip).resize(Math.max(...widths)).png({ compressionLevel: 1 }).toBuffer();
  const sizes = await Promise.all(widths.map(async (width) => {
    const { size } = await sharp(base).resize(width).webp({ quality, effort: 6, smartSubsample: true }).toFile(`${photos}/${name}-${width}.webp`);
    return `${width}: ${Math.round(size / 1024)} KB`;
  }));
  console.log(name, sizes.join(', '));
}

for (const { name, path } of [...licensed, ...samples]) {
  const own = licensed.some((one) => one.name === name);
  const { low, at = [0.5, 0.5], tall, skip, zoom, flip, quality = own ? 74 : 60 } = cuts[name] ?? {};
  const { autoOrient: size } = await sharp(path).metadata();
  // The older samples only came in the flat shape.
  const flat = !own && size.width / size.height > 1.75;
  await write(path, cut(size, low || flat ? LOW : 1.5, at, skip, zoom), name, [...(own ? WIDTHS : WIDTHS.slice(0, 3)), ...(low ? [PHONE_BANNER] : [])], quality, flip);
  if (tall) await write(path, cut(size, TALL, tall), `${name}-tall`, TALL_WIDTHS, quality);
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
