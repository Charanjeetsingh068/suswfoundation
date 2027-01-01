// Makes the web versions of the logo. Run `npm run images` after replacing sussw-logo.png.
import sharp from 'sharp';

const source = 'sussw-logo.png';
const logo = (size) => sharp(source).resize(size, size, { fit: 'contain', background: '#0000' });

await sharp(source).webp({ quality: 78 }).toFile('src/assets/images/logo/logo-400.webp');
await logo(112).webp({ quality: 84 }).toFile('src/assets/images/logo/logo-112.webp');
await sharp(source).resize(320).webp({ quality: 80 }).toFile('src/assets/images/logo/logo-320.webp');
await sharp(source).resize(200).webp({ quality: 80 }).toFile('src/assets/images/logo/logo-200.webp');
await logo(48).png().toFile('public/favicon.png');
await logo(180).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png');

const lanes = Array.from({ length: 13 }, (_, i) => `<path d="M600 300 L${-1800 + i * 400} 900"/>`).join('');
const card = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#0A2E86"/><g stroke="#fff" stroke-width="5" stroke-opacity=".55">${lanes}</g></svg>`;
await sharp(Buffer.from(card))
  .composite([{ input: await sharp(source).png().toBuffer(), left: 400, top: 110 }])
  .jpeg({ quality: 84 })
  .toFile('public/share.jpg');
