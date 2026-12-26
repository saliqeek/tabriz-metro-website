// Generates public/images/og-cover.png (1200x630) from vector shapes and the real Tabriz Metro app logo.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200;
const H = 630;

const bg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b5f66"/>
      <stop offset="1" stop-color="#07131f"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <g stroke="#36d6d0" stroke-opacity="0.22" fill="none" transform="translate(980 315)">
    <circle r="300" stroke-width="2"/>
    <circle r="220" stroke-width="1.5" stroke-dasharray="2 12"/>
    <rect x="-150" y="-150" width="300" height="300" rx="10" stroke-width="2"/>
    <rect x="-150" y="-150" width="300" height="300" rx="10" stroke-width="2" transform="rotate(45)"/>
    <rect x="-95" y="-95" width="190" height="190" rx="6" stroke-width="2" transform="rotate(45)"/>
  </g>
  <line x1="60" y1="500" x2="1140" y2="500" stroke="#ffb648" stroke-width="8" stroke-linecap="round" stroke-opacity="0.9"/>
  <circle cx="120" cy="500" r="13" fill="#07131f" stroke="#ffb648" stroke-width="5"/>
  <circle cx="1140" cy="500" r="13" fill="#07131f" stroke="#ffb648" stroke-width="5"/>
  <circle cx="620" cy="500" r="17" fill="#ffb648"/>
  <text x="190" y="170" fill="#f4f7fa" font-family="DejaVu Sans, Arial, sans-serif" font-size="78" font-weight="800">Tabriz Metro</text>
  <text x="192" y="252" fill="#cfeceb" font-family="DejaVu Sans, Arial, sans-serif" font-size="34">Line 1 · Next train · Map · Trip planner</text>
  <text x="192" y="306" fill="#8fd6d3" font-family="DejaVu Sans, Arial, sans-serif" font-size="28">Offline first · No account · Built for Tabriz</text>
</svg>`);

// Brand mark: the real app icon (public/images/brand/logo.png), cropped to its rounded tile.
const logoTile = await sharp(join(root, 'public/images/brand/logo.png'))
  .resize(148, 148, { fit: 'cover' })
  .extract({ left: 8, top: 8, width: 132, height: 132 })
  .composite([
    {
      input: Buffer.from(
        '<svg xmlns="http://www.w3.org/2000/svg" width="132" height="132"><rect width="132" height="132" rx="34" fill="#fff"/></svg>',
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

await sharp(bg)
  .composite([{ input: logoTile, left: 24, top: 58 }])
  .png()
  .toFile(join(root, 'public/images/og-cover.png'));
console.log('og-cover.png written');
