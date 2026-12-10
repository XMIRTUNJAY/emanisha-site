// Generate the Daily Common Cents app icons from the brand coin.
//   node ./tools/make-dcc-icons.mjs
// Output: apps/daily-common-cents/public/favicon.png (96) and icon-512.png.
// Run once (or after a brand change); the PNGs are committed like dhyaana's.
import sharp from 'sharp';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const outDir = join(root, 'apps', 'daily-common-cents', 'public');

const coin = (size) => Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">
  <rect width="100" height="100" rx="18" fill="#1A3C34"/>
  <circle cx="50" cy="50" r="38" fill="#E9C46A" stroke="#C9A227" stroke-width="5"/>
  <circle cx="50" cy="50" r="31" fill="none" stroke="#FFF8EC" stroke-width="2.5"/>
  <text x="50" y="69" text-anchor="middle" fill="#1A3C34"
        font-family="Georgia, Cambria, 'Times New Roman', serif"
        font-size="48" font-weight="700">&#162;</text>
</svg>`);

await sharp(coin(96)).png().toFile(join(outDir, 'favicon.png'));
await sharp(coin(512)).png().toFile(join(outDir, 'icon-512.png'));
console.log('icons written: favicon.png (96x96), icon-512.png (512x512)');
