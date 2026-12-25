#!/usr/bin/env node
/**
 * Copies verified data and assets from a local checkout of the Android repo.
 *
 * Usage:
 *   ANDROID_REPO=/path/to/tabriz-metro node scripts/sync-data.mjs
 *
 * Default source folder: ./.android-repo (git-ignored).
 * The script never rewrites station names, order or timetable values. It only
 * copies files and writes src/data/source-manifest.json.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const source = resolve(process.env.ANDROID_REPO || join(root, '.android-repo'));

if (!existsSync(join(source, 'data', 'tabriz-metro-line1-schedules.json'))) {
  console.error(`Android repo not found at ${source}. Set ANDROID_REPO or clone it to .android-repo.`);
  process.exit(1);
}

function commitSha() {
  try {
    return execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

function readVersion() {
  const pubspec = readFileSync(join(source, 'pubspec.yaml'), 'utf8');
  const m = pubspec.match(/^version:\s*(.+)$/m);
  return m ? m[1].trim() : 'unknown';
}

const ensure = (p) => mkdirSync(p, { recursive: true });

// 1. Data files
ensure(join(root, 'src/data'));
ensure(join(root, 'public/data'));
const dataFiles = [
  'tabriz-metro-line1-schedules.json',
  'stations-geo.json',
  'iran-holidays.json',
  'metro-service-closures.json',
];
for (const f of dataFiles) {
  copyFileSync(join(source, 'data', f), join(root, 'src/data', f));
}
copyFileSync(join(root, 'src/data/tabriz-metro-line1-schedules.json'), join(root, 'public/data/timetable.json'));
copyFileSync(join(root, 'src/data/stations-geo.json'), join(root, 'public/data/stations.json'));

// 2. Screenshots (docs/screenshots/*.webp)
ensure(join(root, 'public/images/screenshots'));
let shots = 0;
for (const f of readdirSync(join(source, 'docs/screenshots'))) {
  if (f.endsWith('.webp')) {
    copyFileSync(join(source, 'docs/screenshots', f), join(root, 'public/images/screenshots', f));
    shots++;
  }
}

// 3. Brand assets (logo artwork is original to the app)
ensure(join(root, 'public/images/brand'));
for (const f of ['logo-white.svg', 'logo-navy.svg', 'logo.png', 'logo-196.png', 'logo-white-1024.png', 'logo-navy-1024.png']) {
  copyFileSync(join(source, 'assets/logo', f), join(root, 'public/images/brand', f));
}
copyFileSync(join(source, 'docs/store-files/icon-512.png'), join(root, 'public/images/brand/icon-512.png'));

// 4. Fonts (Vazirmatn, SIL OFL 1.1, already used by the app)
ensure(join(root, 'public/fonts/vazirmatn'));
for (const f of readdirSync(join(source, 'assets/fonts/vazirmatn'))) {
  copyFileSync(join(source, 'assets/fonts/vazirmatn', f), join(root, 'public/fonts/vazirmatn', f));
}

// 5. Manifest
const manifest = {
  sourceRepository: 'https://github.com/saliqeek/tabriz-metro',
  sourceCommit: commitSha(),
  sourceVersion: readVersion(),
  syncedAt: new Date().toISOString().slice(0, 10),
  files: {
    timetable: 'data/tabriz-metro-line1-schedules.json',
    stations: 'data/stations-geo.json',
    holidays: 'data/iran-holidays.json',
    closures: 'data/metro-service-closures.json',
    screenshots: 'docs/screenshots/*.webp',
    logo: 'assets/logo/',
    fonts: 'assets/fonts/vazirmatn/',
  },
  screenshotsCopied: shots,
};
writeFileSync(join(root, 'src/data/source-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('Synced from', source, '\n', JSON.stringify(manifest, null, 2));
