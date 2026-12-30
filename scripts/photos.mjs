// Turns the originals in images/ into the light files the site uses. Run `npm run photos` after replacing one.
// Keep the file name; .jpg, .jpeg, .png and .webp all work.
import { copyFile, mkdir, readdir, rm, stat } from 'node:fs/promises';
import { parse } from 'node:path';
import sharp from 'sharp';

const photos = 'src/assets/images/photos';
const videos = 'src/assets/videos';
/** Every photo is cut to the same shape, so a new one never moves the page. */
const SHAPE = 1200 / 630;
const VIDEO_LIMIT = 2.5 * 1024 * 1024;

await rm(photos, { recursive: true, force: true });
await mkdir(photos, { recursive: true });
await mkdir(videos, { recursive: true });

for (const file of await readdir('images/photos')) {
  const { name, ext } = parse(file);
  if (!/^\.(jpe?g|png|webp)$/i.test(ext)) continue;
  for (const width of [1200, 640]) {
    const info = await sharp(`images/photos/${file}`)
      .rotate()
      .resize(width, Math.round(width / SHAPE), { fit: 'cover', position: 'attention' })
      .webp({ quality: 60, effort: 6 })
      .toFile(`${photos}/${name}-${width}.webp`);
    console.log(`${name}-${width}.webp  ${Math.round(info.size / 1024)} KB`);
  }
}
for (const file of await readdir('images/videos')) {
  if (!file.endsWith('.mp4')) continue;
  const { size } = await stat(`images/videos/${file}`);
  if (size > VIDEO_LIMIT) console.warn(`${file} is ${(size / 1024 / 1024).toFixed(1)} MB. Keep it under 2.5 MB (960 px wide, no sound, 10 to 15 seconds).`);
  await copyFile(`images/videos/${file}`, `${videos}/${file}`);
}
