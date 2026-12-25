/**
 * Build web derivatives for the licensed documentary photos catalogued in
 * src/data/media-assets.json. Originals are NOT stored in Git; download each
 * file from its Wikimedia Commons page into a local folder and pass it here:
 *
 *   node scripts/optimize-media.mjs --src "C:/path/to/downloaded-originals"
 *
 * The expected input file name for each asset is its `sourceFile` field.
 * Output: public/media/photos/<group>/<id>-<width>.<avif|webp|jpg>
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const srcIdx = args.indexOf('--src');
const srcDir = srcIdx >= 0 ? args[srcIdx + 1] : 'media-src';
const WIDTHS = [640, 960, 1440, 1920];

const manifest = JSON.parse(fs.readFileSync('src/data/media-assets.json', 'utf8'));
const photos = manifest.assets.filter((a) => a.type === 'photograph');

for (const asset of photos) {
  const input = path.join(srcDir, asset.sourceFile);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${asset.id}: ${input} not found`);
    continue;
  }
  const outDir = path.join('public', 'media', 'photos', asset.group);
  fs.mkdirSync(outDir, { recursive: true });
  const meta = await sharp(input).metadata();
  for (const w of WIDTHS) {
    if (w > meta.width) continue;
    const base = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
    for (const [ext, opts] of [
      ['avif', { quality: 52, effort: 5 }],
      ['webp', { quality: 74 }],
      ['jpg', { quality: 78, mozjpeg: true }],
    ]) {
      const out = path.join(outDir, `${asset.id}-${w}.${ext}`);
      await base.clone().toFormat(ext, opts).toFile(out);
    }
    console.log(`${asset.id}-${w} ✓`);
  }
  const files = fs.readdirSync(outDir).filter((f) => f.startsWith(`${asset.id}-`));
  const bytes = files.reduce((sum, f) => sum + fs.statSync(path.join(outDir, f)).size, 0);
  console.log(`  ${asset.id}: ${files.length} files, ${(bytes / 1024).toFixed(0)} KB total`);
}
