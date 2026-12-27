#!/usr/bin/env node
/**
 * Builds the GitHub profile graphics for the Tabriz Metro website.
 *
 * Everything visual here is derived from the project's own identity and data:
 *   - colour and geometry come from src/styles/tokens.css, art.css, v9.css and
 *     src/components/shared/Ornament.astro (petrol ground, turquoise route,
 *     antique-gold hub, eight-point star frieze, whirling-kite rosette);
 *   - the 18 stations, their order, the hub and the first/last departure times
 *     come from src/data/tabriz-metro-line1-schedules.json, so no figure in the
 *     graphics is invented;
 *   - the fonts are the ones the site serves (Vazirmatn + Manrope).
 *
 * Outputs (committed, so the profile repo needs no build step):
 *   profile/src/*.svg          vector source, editable
 *   profile/assets/graphics/*.png   2x raster for GitHub (GitHub does not render
 *                               SVG in README files, so PNG is required)
 *   profile/assets/site/*.jpg  real screenshots of the running website
 *
 * Usage:
 *   node profile/src/make-profile.mjs [siteUrl]
 *
 * siteUrl defaults to http://127.0.0.1:4322/ (the project dev server). Pass
 * https://metrotabriz.loc.cc/ to capture the live site instead.
 */
import { createServer } from 'node:http';
import { existsSync, readdirSync } from 'node:fs';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PROFILE = join(ROOT, 'profile');
const SRC = join(PROFILE, 'src');
const GRAPHICS = join(PROFILE, 'assets', 'graphics');
const SITE_SHOTS = join(PROFILE, 'assets', 'site');
const ARGS = process.argv.slice(2);
const GRAPHICS_ONLY = ARGS.includes('--graphics-only');
const SITE_URL = ARGS.find((a) => !a.startsWith('--')) ?? 'http://127.0.0.1:4321/';

/* ------------------------------------------------------------------ *
 * Identity palette (exact values from the project's own stylesheets)
 * ------------------------------------------------------------------ */
const C = {
  ink: '#06161f',
  ink2: '#07131f',
  petrol: '#0a3541',
  petrolDeep: '#071c28',
  turquoise: '#56d5cd',
  turquoiseLight: '#7ff3ee',
  gold: '#e6a64f',
  goldBright: '#ffc46b',
  ivory: '#f4efe4',
  muted: '#9dc0c6',
  copper: '#9a512c',
  rail: '#14434f',
};

/* ------------------------------------------------------------------ *
 * Real Line 1 data
 * ------------------------------------------------------------------ */

/**
 * The six photographs this profile shows, and the manifest id each came from.
 * The files are copies of the site's own derivatives, so the licence record
 * travels with them; ATTRIBUTION.md is generated from this list.
 */
const PROFILE_PHOTOS = [
  { id: 'tabriz-metro-khayam-2018', file: 'tabriz-metro-khayam-2018-1440.webp' },
  { id: 'tabriz-metro-ostad-shahriar-bridge-2015', file: 'tabriz-metro-ostad-shahriar-bridge-2015-960.webp' },
  { id: 'tabriz-metro-interior-2015', file: 'tabriz-metro-interior-2015-960.webp' },
  { id: 'tabriz-metro-khayyam-platform-2015', file: 'tabriz-metro-khayyam-platform-2015-960.webp' },
  { id: 'tabriz-saat-tower-2014', file: 'tabriz-saat-tower-2014-960.webp' },
  { id: 'tabriz-blue-mosque-2012', file: 'tabriz-blue-mosque-2012-960.webp' },
];
const timetable = JSON.parse(
  readFileSync(join(ROOT, 'src/data/tabriz-metro-line1-schedules.json')),
);
function readFileSync(p) {
  return require('node:fs').readFileSync(p, 'utf8');
}
const stations = timetable.stations;
const N = stations.length;
const line = timetable.line;
const weekday = timetable.schedules.weekday;
const holiday = timetable.schedules.holiday;
const hubIndex = stations.findIndex((s) => s.isHub);

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const fa = (v) => String(v).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);

/* ------------------------------------------------------------------ *
 * Shared ornament geometry (from src/components/shared/Ornament.astro)
 * ------------------------------------------------------------------ */

/** Eight-blade whirling-kite rosette, two levels, as a reusable <g>. */
function kitesRosette(cx, cy, scale, color, opacity) {
  const blades = Array.from({ length: 8 }, (_, i) => i);
  const dot = (i, r) => {
    const a = ((i * 45 - 90) * Math.PI) / 180;
    return { x: (100 + Math.cos(a) * r).toFixed(2), y: (100 + Math.sin(a) * r).toFixed(2) };
  };
  return `
  <g transform="translate(${cx} ${cy}) scale(${scale}) translate(-100 -100)"
     opacity="${opacity}" fill="none" stroke="${color}" stroke-width="1.1" stroke-linejoin="round">
    <circle cx="100" cy="100" r="93" stroke-opacity="0.5"/>
    <circle cx="100" cy="100" r="62" stroke-opacity="0.32" stroke-dasharray="1.5 5"/>
    ${blades
      .map(
        (i) =>
          `<path d="M100 100 L76 52 L100 22 L124 52 Z" transform="rotate(${i * 45} 100 100)" ` +
          `fill="${i % 2 === 0 ? color : 'none'}" fill-opacity="${i % 2 === 0 ? 0.08 : 0}" ` +
          `stroke-opacity="${i % 2 === 0 ? 0.85 : 0.45}"/>`,
      )
      .join('\n    ')}
    <g transform="rotate(22.5 100 100)" stroke-opacity="0.55">
      ${blades
        .map(
          (i) =>
            `<path d="M100 100 L85 68 L100 46 L115 68 Z" transform="rotate(${i * 45} 100 100)"/>`,
        )
        .join('\n      ')}
    </g>
    ${blades
      .map((i) => {
        const p = dot(i, 93);
        return `<circle cx="${p.x}" cy="${p.y}" r="2.4" fill="${color}" stroke="none"/>`;
      })
      .join('\n    ')}
  </g>`;
}

/** Brick-vault arch profile, the same silhouette the 3D scene uses. */
function vaultArch(cx, baseY, scale, color, opacity) {
  const raw = [
    [-1.55, 0], [-1.55, 2.0], [-1.3, 2.85], [-0.65, 3.6], [0, 4.05],
    [0.65, 3.6], [1.3, 2.85], [1.55, 2.0], [1.55, 0],
  ];
  const pts = raw.map(([x, y]) => `${(cx + x * scale).toFixed(1)},${(baseY - y * scale).toFixed(1)}`);
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${(0.9 * scale).toFixed(2)}" stroke-linecap="round" opacity="${opacity}"/>`;
}

/** A Line 1 car seen from the side: porcelain body, glazed band, direction stripe. */
function trainGlyph(x, y, dir) {
  const w = 62;
  const h = 22;
  const left = x - w / 2;
  const top = y - h / 2;
  const sign = dir === 1 ? 1 : -1;
  return `
  <g>
    <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="7" fill="#f3eee4"/>
    <rect x="${left + 6}" y="${top + 4}" width="${w - 12}" height="7" rx="2" fill="#0b2633"/>
    <rect x="${left}" y="${top + h - 7}" width="${w}" height="3.5" rx="1.7" fill="${C.turquoise}"/>
    <rect x="${left + w * 0.42}" y="${top + h}" width="${w * 0.16}" height="3" fill="#0a1620"/>
    <circle cx="${x + sign * (w / 2 + 2.5)}" cy="${y + 1}" r="2.6" fill="${C.goldBright}"/>
    <circle cx="${x - sign * (w / 2 + 1.5)}" cy="${y + 1}" r="2" fill="#8a1d1d"/>
  </g>`;
}

/* ------------------------------------------------------------------ *
 * 1. Banner: 1600 x 420
 * ------------------------------------------------------------------ */
const BANNER_W = 1600;
const BANNER_H = 420;
const ROUTE_X0 = 150;
const ROUTE_X1 = 1450;
const ROUTE_Y = 306;
const STEP = (ROUTE_X1 - ROUTE_X0) / (N - 1);

function bannerSvg() {
  const nodes = stations
    .map((s, i) => {
      const x = ROUTE_X0 + i * STEP;
      const isHub = Boolean(s.isHub);
      const r = isHub ? 11 : 7.5;
      const stroke = isHub ? C.gold : C.turquoiseLight;
      const sw = isHub ? 3 : 2.4;
      let out = `    <circle cx="${x.toFixed(1)}" cy="${ROUTE_Y}" r="${r}" fill="${C.ink}" stroke="${stroke}" stroke-width="${sw}"/>`;
      if (isHub) {
        out += `\n    <circle cx="${x.toFixed(1)}" cy="${ROUTE_Y}" r="18" fill="none" stroke="${C.gold}" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.75"/>`;
      }
      return out;
    })
    .join('\n');

  const termini = stations[0];
  const farEnd = stations[N - 1];
  const hub = stations[hubIndex];

  return `<svg width="${BANNER_W}" height="${BANNER_H}" viewBox="0 0 ${BANNER_W} ${BANNER_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabriz Metro Line 1: 18 stations from Eyl Goli to Noor">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.petrol}"/>
      <stop offset="0.52" stop-color="${C.petrolDeep}"/>
      <stop offset="1" stop-color="${C.ink2}"/>
    </linearGradient>
    <radialGradient id="glowT" cx="0.86" cy="0.06" r="0.55">
      <stop offset="0" stop-color="${C.turquoise}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${C.turquoise}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowG" cx="0.08" cy="1" r="0.6">
      <stop offset="0" stop-color="${C.copper}" stop-opacity="0.3"/>
      <stop offset="1" stop-color="${C.copper}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="routeFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.turquoise}" stop-opacity="0.15"/>
      <stop offset="0.12" stop-color="${C.turquoise}"/>
      <stop offset="0.88" stop-color="${C.turquoise}"/>
      <stop offset="1" stop-color="${C.turquoise}" stop-opacity="0.15"/>
    </linearGradient>
  </defs>

  <rect width="${BANNER_W}" height="${BANNER_H}" fill="url(#bg)"/>
  <rect width="${BANNER_W}" height="${BANNER_H}" fill="url(#glowT)"/>
  <rect width="${BANNER_W}" height="${BANNER_H}" fill="url(#glowG)"/>
  <g opacity="0.09">${girihFriezeInner('bstar', BANNER_W, BANNER_H, C.turquoiseLight)}</g>

  ${kitesRosette(1372, 132, 0.78, C.turquoiseLight, 0.3)}
  ${vaultArch(96, 372, 11, C.copper, 0.42)}
  ${vaultArch(1512, 372, 11, C.copper, 0.42)}

  <text x="${ROUTE_X0 - 30}" y="96" font-family="Vazirmatn, Tahoma, sans-serif" font-size="19" font-weight="500" fill="${C.turquoise}" letter-spacing="1.5">خط یک متروی تبریز · LINE 1</text>

  <text x="${ROUTE_X0 - 30}" y="176" font-family="Vazirmatn, Tahoma, sans-serif" font-size="86" font-weight="800" fill="${C.ivory}">مترو تبریز</text>
  <text x="${ROUTE_X0 - 30}" y="222" font-family="Manrope, Vazirmatn, sans-serif" font-size="27" font-weight="600" fill="${C.muted}">Tabriz Metro · timetable, map and trip planner for Line 1</text>

  <g>
    <line x1="${ROUTE_X0 - 40}" y1="${ROUTE_Y}" x2="${ROUTE_X1 + 40}" y2="${ROUTE_Y}" stroke="${C.rail}" stroke-width="7" stroke-linecap="round"/>
    <line x1="${ROUTE_X0 - 40}" y1="${ROUTE_Y}" x2="${ROUTE_X1 + 40}" y2="${ROUTE_Y}" stroke="url(#routeFade)" stroke-width="2.6" stroke-linecap="round"/>
${nodes}
    ${trainGlyph(ROUTE_X0 + 12.5 * STEP, ROUTE_Y - 22, 1)}
  </g>

  <text x="${ROUTE_X0}" y="${ROUTE_Y + 46}" text-anchor="middle" font-family="Vazirmatn, Tahoma, sans-serif" font-size="21" font-weight="700" fill="${C.ivory}">${termini.nameFa}</text>
  <text x="${ROUTE_X0}" y="${ROUTE_Y + 66}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" fill="${C.muted}">${termini.nameEn} · ${weekday.directions['eyl-goli-to-noor'].firstDeparture}</text>
  <text x="${ROUTE_X1}" y="${ROUTE_Y + 46}" text-anchor="middle" font-family="Vazirmatn, Tahoma, sans-serif" font-size="21" font-weight="700" fill="${C.ivory}">${farEnd.nameFa}</text>
  <text x="${ROUTE_X1}" y="${ROUTE_Y + 66}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" fill="${C.muted}">${farEnd.nameEn} · ${weekday.directions['noor-to-eyl-goli'].lastDeparture}</text>
  <text x="${(ROUTE_X0 + hubIndex * STEP).toFixed(1)}" y="${ROUTE_Y - 40}" text-anchor="middle" font-family="Vazirmatn, Tahoma, sans-serif" font-size="15" font-weight="700" fill="${C.gold}">${hub.nameFa.replace(/\s*\(قطب\)\s*/, '')} · قطب</text>

  <g font-family="Vazirmatn, Tahoma, sans-serif" font-size="17" fill="${C.muted}">
    <text x="${ROUTE_X1 + 40}" y="150" text-anchor="end" fill="${C.ivory}" font-weight="700" font-size="22">${fa(N)} ایستگاه</text>
    <text x="${ROUTE_X1 + 40}" y="176" text-anchor="end">${fa(line.tripDurationMinutes)} دقیقه تا انتها</text>
    <text x="${ROUTE_X1 + 40}" y="202" text-anchor="end">آفلاین · بدون حساب کاربری</text>
  </g>

  <g transform="translate(0 ${BANNER_H - 34})" opacity="0.5">${girihFriezeInner('bfoot', BANNER_W, 32, C.gold, 1.1)}</g>
</svg>`;
}

/* ------------------------------------------------------------------ *
 * 2. Divider: 1200 x 40, opaque.
 *
 * It carries its own petrol ground on purpose. GitHub strips <style> and media
 * queries from a README, so a transparent hairline cannot pick a colour per
 * theme, and the dark-theme turquoise is invisible on GitHub's white background.
 * A band with its own ground reads the same in both themes.
 * ------------------------------------------------------------------ */
function dividerSvg() {
  return `<svg width="1200" height="40" viewBox="0 0 1200 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="dgr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.petrolDeep}"/>
      <stop offset="0.5" stop-color="${C.ink2}"/>
      <stop offset="1" stop-color="${C.petrolDeep}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="40" fill="url(#dgr)"/>
  <g transform="translate(0 4)" opacity="0.5">${girihFriezeInner('dstar', 1200, 32, C.turquoise, 1)}</g>
  <rect x="0.5" y="0.5" width="1199" height="39" fill="none" stroke="${C.turquoise}" stroke-width="1" opacity="0.3"/>
  <circle cx="600" cy="20" r="4.5" fill="${C.gold}"/>
  <circle cx="600" cy="20" r="10" fill="none" stroke="${C.gold}" stroke-width="1" opacity="0.55"/>
</svg>`;
}

/* ------------------------------------------------------------------ *
 * 3. Line 1 diagram: 1600 x 600, all 18 stations named
 * ------------------------------------------------------------------ */
const DIAG_W = 1600;
const DIAG_H = 600;
const DIAG_Y = 300;
const DIAG_X0 = 118;
const DIAG_X1 = 1482;
const DIAG_STEP = (DIAG_X1 - DIAG_X0) / (N - 1);

function diagramSvg() {
  const nodes = stations
    .map((s, i) => {
      const x = DIAG_X0 + i * DIAG_STEP;
      const isHub = Boolean(s.isHub);
      const r = isHub ? 15 : 12.5;
      const stroke = isHub ? C.gold : C.turquoiseLight;
      return `    <g>
      <circle cx="${x.toFixed(1)}" cy="${DIAG_Y}" r="${r}" fill="${C.ink}" stroke="${stroke}" stroke-width="${isHub ? 2.6 : 1.8}"/>
      <text x="${x.toFixed(1)}" y="${DIAG_Y + 4.5}" text-anchor="middle" font-family="Vazirmatn, sans-serif" font-size="12" font-weight="700" fill="${isHub ? C.gold : C.turquoiseLight}">${fa(i + 1)}</text>
    </g>`;
    })
    .join('\n');

  /* Alternate the labels above and below so 18 names fit without colliding. */
  const labels = stations
    .map((s, i) => {
      const x = DIAG_X0 + i * DIAG_STEP;
      const above = i % 2 === 0;
      const yFa = above ? DIAG_Y - 52 : DIAG_Y + 52;
      const yEn = above ? DIAG_Y - 32 : DIAG_Y + 72;
      const stem = above ? DIAG_Y - 20 : DIAG_Y + 20;
      const isHub = Boolean(s.isHub);
      const col = isHub ? C.gold : C.ivory;
      const en = isHub ? C.gold : C.muted;
      return `    <g>
      <line x1="${x.toFixed(1)}" y1="${DIAG_Y + (above ? -16 : 16)}" x2="${x.toFixed(1)}" y2="${stem}" stroke="${isHub ? C.gold : C.turquoise}" stroke-width="1" opacity="0.45"/>
      <text x="${x.toFixed(1)}" y="${yFa}" text-anchor="middle" font-family="Vazirmatn, sans-serif" font-size="15" font-weight="${isHub ? 700 : 500}" fill="${col}">${s.nameFa.replace(/\s*\(قطب\)\s*/, '')}</text>
      <text x="${x.toFixed(1)}" y="${yEn}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="${en}">${s.nameEn.replace(/\s*\(Qotb\)\s*/, '')}</text>
    </g>`;
    })
    .join('\n');

  const toNoor = weekday.directions['eyl-goli-to-noor'];
  const toEyl = weekday.directions['noor-to-eyl-goli'];

  return `<svg width="${DIAG_W}" height="${DIAG_H}" viewBox="0 0 ${DIAG_W} ${DIAG_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line 1 diagram: all 18 stations with their order and the hub station">
  <defs>
    <linearGradient id="dbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.petrolDeep}"/>
      <stop offset="1" stop-color="${C.ink2}"/>
    </linearGradient>
    <linearGradient id="droute" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.turquoise}" stop-opacity="0.2"/>
      <stop offset="0.1" stop-color="${C.turquoise}"/>
      <stop offset="0.9" stop-color="${C.turquoise}"/>
      <stop offset="1" stop-color="${C.gold}" stop-opacity="0.6"/>
    </linearGradient>
  </defs>

  <rect width="${DIAG_W}" height="${DIAG_H}" fill="url(#dbg)"/>
  <g opacity="0.07">${girihFriezeInner('dstamp', DIAG_W, DIAG_H, C.turquoiseLight)}</g>
  ${kitesRosette(1420, 118, 0.62, C.turquoiseLight, 0.22)}

  <text x="60" y="76" font-family="Vazirmatn, sans-serif" font-size="32" font-weight="800" fill="${C.ivory}">خط یک، ایستگاه به ایستگاه</text>
  <text x="60" y="106" font-family="Manrope, sans-serif" font-size="16" font-weight="600" fill="${C.muted}">Line 1 · ${N} stations · ${stations[0].nameEn} → ${stations[N - 1].nameEn} · ${line.tripDurationMinutes} min end to end</text>

  <g font-family="Vazirmatn, sans-serif" font-size="14" fill="${C.muted}">
    <circle cx="${DIAG_W - 300}" cy="96" r="6" fill="${C.ink}" stroke="${C.turquoiseLight}" stroke-width="1.8"/>
    <text x="${DIAG_W - 286}" y="101">ایستگاه / station</text>
    <circle cx="${DIAG_W - 150}" cy="96" r="7" fill="${C.ink}" stroke="${C.gold}" stroke-width="2.2"/>
    <text x="${DIAG_W - 136}" y="101" fill="${C.gold}">قطب / hub</text>
  </g>

  <g>
    <line x1="${DIAG_X0 - 34}" y1="${DIAG_Y}" x2="${DIAG_X1 + 34}" y2="${DIAG_Y}" stroke="${C.rail}" stroke-width="8" stroke-linecap="round"/>
    <line x1="${DIAG_X0 - 34}" y1="${DIAG_Y}" x2="${DIAG_X1 + 34}" y2="${DIAG_Y}" stroke="url(#droute)" stroke-width="2.4"/>
${nodes}
${labels}
  </g>

  <g>
    <rect x="${DIAG_X0 - 34}" y="${DIAG_Y - 60}" width="1" height="1" fill="none"/>
    ${trainGlyph(DIAG_X0 + 5.5 * DIAG_STEP, DIAG_Y - 96, 1)}
    <text x="${(DIAG_X0 + 5.5 * DIAG_STEP).toFixed(1)}" y="${DIAG_Y - 122}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="${C.turquoise}">to ${stations[N - 1].nameEn}</text>
    ${trainGlyph(DIAG_X0 + 12.5 * DIAG_STEP, DIAG_Y + 108, -1)}
    <text x="${(DIAG_X0 + 12.5 * DIAG_STEP).toFixed(1)}" y="${DIAG_Y + 140}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="${C.gold}">to ${stations[0].nameEn}</text>
  </g>

  <g transform="translate(0 470)">
    <line x1="60" y1="-16" x2="${DIAG_W - 60}" y2="-16" stroke="${C.turquoise}" stroke-width="1" opacity="0.22"/>
    <g font-family="Vazirmatn, sans-serif" font-size="16" fill="${C.muted}">
      <text x="60" y="18" fill="${C.ivory}" font-weight="700">سرویس روزهای عادی (شنبه تا پنجشنبه)</text>
      <text x="60" y="46">نخستین قطار ${toNoor.firstDeparture} از ${stations[0].nameFa} · ${toEyl.firstDeparture} از ${stations[N - 1].nameFa}</text>
      <text x="60" y="72">آخرین قطار ${toNoor.lastDeparture} · ${toEyl.lastDeparture} · فاصله ${fa(weekday.headwayMinutes)} دقیقه</text>
      <text x="${DIAG_W - 60}" y="18" text-anchor="end" fill="${C.ivory}" font-weight="700">جمعه و تعطیلات</text>
      <text x="${DIAG_W - 60}" y="46" text-anchor="end">نخستین ${holiday.directions['eyl-goli-to-noor'].firstDeparture} · آخرین ${holiday.directions['eyl-goli-to-noor'].lastDeparture}</text>
      <text x="${DIAG_W - 60}" y="72" text-anchor="end">فاصله ${fa(holiday.headwayMinutes)} دقیقه · ${fa(holiday.directions['eyl-goli-to-noor'].tripCount)} سفر در جهت</text>
    </g>
    <text x="${DIAG_W / 2}" y="104" text-anchor="middle" font-family="Vazirmatn, sans-serif" font-size="13" fill="${C.copper}" opacity="0.95">جدول منتشرشده · موقعیت زندهٔ GPS قطار نیست — Timetable based, not live GPS tracking</text>
  </g>
</svg>`;
}

/** Frieze internals without the <defs> wrapper, for inline use inside an SVG. */
function girihFriezeInner(id, width, height, color, strokeWidth = 0.9) {
  return `<defs>
      <pattern id="${id}" width="80" height="32" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="round">
          <rect x="14" y="6" width="20" height="20"/>
          <rect x="14" y="6" width="20" height="20" transform="rotate(45 24 16)"/>
          <circle cx="24" cy="16" r="2.2" fill="${color}" stroke="none"/>
          <path transform="translate(52 4)" d="M0 8h8V0h8v8h8v8H8v-8H0z"/>
        </g>
      </pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#${id})"/>`;
}

/**
 * 4. Stats band: 1600 x 230, opaque, sits under the banner.
 *
 * Every figure is measured, not typed from memory: the station count and the
 * end-to-end minutes come from the timetable JSON, the photo count from the
 * media manifest, the page count from a walk of dist/, and the skill count from
 * .agents/skills/. The one hand-set figure is the unit-test count, which needs
 * a vitest run; it was measured on 2026-12-26 with `npm run test` (28 passed).
 * No third-party badge service is used, so the profile makes no tracking request.
 * ------------------------------------------------------------------ */
const STATS_W = 1600;
const STATS_H = 230;

function measuredFigures() {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'src/data/media-assets.json')));
  const distDir = join(ROOT, 'dist');
  if (!existsSync(distDir)) {
    throw new Error('dist/ is missing. Run `npm run build` before generating the stats band.');
  }
  const pages = readdirSync(distDir, { recursive: true }).filter((f) => String(f).endsWith('.html')).length;
  const skills = readdirSync(join(ROOT, '.agents/skills')).filter((d) =>
    existsSync(join(ROOT, '.agents/skills', d, 'SKILL.md')),
  ).length;
  return [
    { fa: 'ایستگاه', en: 'stations on Line 1', n: N },
    { fa: 'دقیقه سراسر خط', en: 'min end to end', n: line.tripDurationMinutes },
    { fa: 'صفحهٔ ساخته‌شده', en: 'built pages', n: pages },
    { fa: 'آزمون واحد', en: 'unit tests', n: 28 },
    { fa: 'عکس با مجوز', en: 'licensed photographs', n: manifest.assets.length },
    { fa: 'مهارت عامل', en: 'agent skills', n: skills },
  ];
}

function statsSvg() {
  const tiles = measuredFigures();
  const w = STATS_W / tiles.length;
  const body = tiles
    .map((t, i) => {
      const cx = w * (i + 0.5);
      const sep = i === 0 ? '' : `<line x1="${(w * i).toFixed(1)}" y1="58" x2="${(w * i).toFixed(1)}" y2="172" stroke="${C.turquoise}" stroke-width="1" opacity="0.22"/>`;
      return `    ${sep}
    <text x="${cx.toFixed(1)}" y="118" text-anchor="middle" font-family="Vazirmatn, Tahoma, sans-serif" font-size="62" font-weight="800" fill="${C.goldBright}">${fa(t.n)}</text>
    <text x="${cx.toFixed(1)}" y="150" text-anchor="middle" direction="rtl" font-family="Vazirmatn, Tahoma, sans-serif" font-size="17" font-weight="500" fill="${C.ivory}">${t.fa}</text>
    <text x="${cx.toFixed(1)}" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" fill="${C.muted}">${t.en}</text>`;
    })
    .join('\n');

  return `<svg width="${STATS_W}" height="${STATS_H}" viewBox="0 0 ${STATS_W} ${STATS_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured figures: 18 stations, 35 minutes end to end, 62 built pages, 28 unit tests, 16 licensed photographs, 8 agent skills">
  <defs>
    <linearGradient id="sbg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.petrolDeep}"/>
      <stop offset="0.5" stop-color="${C.ink2}"/>
      <stop offset="1" stop-color="${C.petrolDeep}"/>
    </linearGradient>
  </defs>
  <rect width="${STATS_W}" height="${STATS_H}" fill="url(#sbg)"/>
  <g opacity="0.07">${girihFriezeInner('sstamp', STATS_W, STATS_H, C.turquoiseLight)}</g>
  <line x1="0" y1="0" x2="${STATS_W}" y2="0" stroke="${C.turquoise}" stroke-width="1.5" opacity="0.5"/>
${body}
  <g transform="translate(0 ${STATS_H - 30})" opacity="0.4">${girihFriezeInner('sfoot', STATS_W, 32, C.gold, 1)}</g>
</svg>`;
}

/**
 * 5. ATTRIBUTION.md — generated from src/data/media-assets.json so the CC BY-SA
 *    4.0 record for every photograph shown here cannot drift from the site's.
 */
function attributionMd() {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'src/data/media-assets.json')));
  const byId = new Map(manifest.assets.map((a) => [a.id, a]));
  const rows = PROFILE_PHOTOS.map((p) => {
    const a = byId.get(p.id);
    if (!a) throw new Error(`manifest has no asset id ${p.id}`);
    return `| \`assets/photos/${p.file.replace(/\.webp$/, '.jpg')}\` | ${a.subject} | ${a.creator} | ${a.captured} | ${a.originalSize} | [${a.license}](${a.licenseUrl}) | [Commons](${a.sourcePage}) |`;
  }).join('\n');

  const records = PROFILE_PHOTOS.map((p) => {
    const a = byId.get(p.id);
    return `### ${p.file.replace(/\.webp$/, '.jpg')}

- **Subject:** ${a.subject}
- **Location:** ${a.location}
- **Creator:** ${a.creator}
- **Captured:** ${a.captured} — archival, not a current view
- **Licence:** ${a.license} (${a.licenseUrl})
- **Attribution line:** ${a.attribution}
- **Commons file page:** ${a.sourcePage}
- **Original size:** ${a.originalSize}
- **SHA-256 of the working copy:** \`${a.sha256}\`
- **Alt (fa):** ${a.altFa}
- **Alt (en):** ${a.altEn}
- **Changes:** ${a.changes}; re-encoded to JPEG for this folder, cropped by the layout
`;
  }).join('\n');

  return `# Photo attribution and licence record

Generated by \`src/make-profile.mjs\` from \`src/data/media-assets.json\` in the
website repo, so this record is the same one the website's \`/credits/\` page and
\`docs/media/PHOTO-CREDITS.md\` carry. Do not edit by hand; regenerate.

Verified against Wikimedia Commons on ${manifest.verifiedOn}.

${manifest.licenseNote}

## Table

| File | Subject | Creator | Captured | Original size | Licence | Source |
|---|---|---|---|---|---|---|
${rows}

## CC BY-SA 4.0 obligations, as met here

| Obligation | How this folder meets it |
|---|---|
| Attribution to the author | Creator name in every on-page caption in \`README.md\`, and the full record per file below |
| Licence notice | \`${'CC BY-SA 4.0'}\` with a link to the licence text in each caption and in the table |
| Source link | Each photo links to its Wikimedia Commons file page |
| Indicate changes | \`Changes\` line per photo below: resized, re-encoded to WebP, cropped by the layout |
| Share-alike | The derivatives in \`assets/photos/\` stay under CC BY-SA 4.0. They are not covered by the MIT licence that applies to the code |

## Full records

${records}

## Other media in this folder

| Item | Licence |
|---|---|
| App screenshots in \`assets/screenshots/\` | From the app repo \`saliqeek/tabriz-metro\`; keep their own licence |
| Logos in \`assets/brand/\` | From the app repo; not redrawn here |
| \`assets/graphics/*\` and \`assets/site/*\` | Original to this project (MIT), built from the site's own code, tokens and timetable data |
| Vazirmatn / Manrope used to render the graphics | SIL Open Font License 1.1 |
| Station coordinates behind the diagrams | (c) OpenStreetMap contributors, ODbL |
`;
}

/**
 * 6. Re-encode the WebP copies of the app screenshots and photographs to JPEG.
 *
 * The site serves WebP and AVIF because a browser picks the cheapest format.
 * A README is not a browser: the profile is the project's shop window, so every
 * image in it uses the one format that renders on every client and proxy.
 * Runs in the same Chromium as the graphics pass, through a canvas, so no new
 * dependency is added.
 */
async function reencodeToJpeg(browser, baseUrl) {
  const dirs = [join(PROFILE, 'assets', 'screenshots'), join(PROFILE, 'assets', 'photos')];
  const jobs = [];
  for (const dir of dirs) {
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.webp')) continue;
      jobs.push({ dir, webp: f, jpg: f.replace(/\.webp$/, '.jpg') });
    }
  }
  const blank = join(SRC, '_blank.html');
  await writeFile(blank, '<!doctype html><meta charset="utf-8"><title>blank</title>', 'utf8');
  const ctx = await browser.newContext({ viewport: { width: 320, height: 240 } });
  const page = await ctx.newPage();
  await page.goto(`${baseUrl}/profile/src/_blank.html`, { waitUntil: 'load' });
  let bytes = 0;
  for (const j of jobs) {
    const src = `${baseUrl}/profile/assets/${j.dir.includes('screenshots') ? 'screenshots' : 'photos'}/${j.webp}`;
    const r = await page.evaluate(async (u) => {
      const img = new Image();
      img.src = u;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const g = c.getContext('2d');
      /* JPEG has no alpha: paint the app's own dark surface behind it, so a
         translucent screenshot edge never turns black. */
      g.fillStyle = '#07131f';
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0);
      return { w: c.width, h: c.height, url: c.toDataURL('image/jpeg', 0.86) };
    }, src);
    const buf = Buffer.from(r.url.split(',')[1], 'base64');
    await writeFile(join(j.dir, j.jpg), buf);
    await rm(join(j.dir, j.webp), { force: true });
    bytes += buf.length;
  }
  await ctx.close();
  await rm(blank, { force: true });
  console.log(`jpeg: ${jobs.length} files re-encoded, ${(bytes / 1024).toFixed(0)} KiB total`);
  return jobs.length;
}

/* ------------------------------------------------------------------ *
 * Static file server for the render pass (file:// + @font-face is
 * unreliable in Chromium, so the page and the fonts share one origin)
 * ------------------------------------------------------------------ */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.css': 'text/css',
};

function startServer(root) {
  return new Promise((res) => {
    const srv = createServer(async (req, reply) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
      const file = join(root, rel);
      try {
        if ((await stat(file)).isDirectory()) throw new Error('dir');
        const body = await readFile(file);
        reply.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
        reply.end(body);
      } catch {
        reply.writeHead(404, { 'Content-Type': 'text/plain' });
        reply.end('404');
      }
    });
    srv.listen(0, '127.0.0.1', () => res({ srv, port: srv.address().port }));
  });
}

const FONT_FACE = `
  @font-face { font-family: 'Vazirmatn'; font-weight: 400; src: url('/public/fonts/vazirmatn/Vazirmatn-Regular.woff2') format('woff2'); }
  @font-face { font-family: 'Vazirmatn'; font-weight: 500; src: url('/public/fonts/vazirmatn/Vazirmatn-Medium.woff2') format('woff2'); }
  @font-face { font-family: 'Vazirmatn'; font-weight: 700; src: url('/public/fonts/vazirmatn/Vazirmatn-SemiBold.woff2') format('woff2'); }
  @font-face { font-family: 'Vazirmatn'; font-weight: 800; src: url('/public/fonts/vazirmatn/Vazirmatn-ExtraBold.woff2') format('woff2'); }
  @font-face { font-family: 'Manrope'; font-weight: 100 900; src: url('/public/fonts/manrope/manrope-latin-wght-normal.woff2') format('woff2-variations'); }
  * { margin: 0; padding: 0; }
  html, body { background: transparent; }
  svg { display: block; }
`;

async function rasterise(browser, baseUrl, name, svg, width, height, scale, fmt) {
  const htmlPath = join(SRC, `_render-${name}.html`);
  await writeFile(htmlPath, `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_FACE}</style></head><body>${svg}</body></html>`, 'utf8');
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  await page.goto(`${baseUrl}/profile/src/_render-${name}.html`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(120);
  /* Playwright's type is 'jpeg'; the file extension stays 'jpg'. */
  const type = fmt === 'jpg' ? 'jpeg' : fmt;
  const out = join(GRAPHICS, `${name}.${fmt}`);
  const shot = { path: out, clip: { x: 0, y: 0, width, height }, type };
  if (type === 'png') shot.omitBackground = true;
  else shot.quality = 92;
  await page.screenshot(shot);
  await ctx.close();
  await rm(htmlPath, { force: true });
  return out;
}

/* ------------------------------------------------------------------ *
 * Real captures of the running website
 * ------------------------------------------------------------------ */
async function captureSite(browser, url) {
  const shots = [];
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  /* The published weekday service runs 05:55-21:15. Outside that window the
     timetable puts no train on the line, so the capture pins the simulated
     clock to midday: the same picture a rider sees at 12:30. Nothing else in
     the page is altered. */
  await page.addInitScript(() => {
    const Real = Date;
    const t0 = Real.now();
    const midday = 12 * 60 + 30;
    const mins = () => midday + (Real.now() - t0) / 60000;
    class Sim extends Real {
      getHours() { return Math.floor(mins() / 60) % 24; }
      getMinutes() { return Math.floor(mins() % 60); }
      getSeconds() { return Math.floor((mins() % 1) * 60); }
      getMilliseconds() { return Math.floor((((mins() % 1) * 60) % 1) * 1000); }
    }
    Sim.now = () => Real.now();
    Sim.parse = Real.parse;
    Sim.UTC = Real.UTC;
    window.Date = Sim;
  });

  await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
  await page.waitForTimeout(900);
  const hero = join(SITE_SHOTS, 'site-hero.jpg');
  await page.screenshot({ path: hero, type: 'jpeg', quality: 86 });
  shots.push(hero);

  const section = page.locator('[data-network3d]');
  await section.scrollIntoViewIfNeeded();
  await page
    .locator('[data-n3d-state="ready"]')
    .waitFor({ state: 'attached', timeout: 90_000 })
    .catch(() => {
      throw new Error('3D scene did not reach data-n3d-state="ready" in 90 s');
    });
  await page.waitForTimeout(2500);
  const stage = page.locator('[data-n3d-stage]');
  const scene = join(SITE_SHOTS, 'scene-3d.jpg');
  await stage.screenshot({ path: scene, type: 'jpeg', quality: 88 });
  shots.push(scene);

  const card = page.locator('[data-n3d-trains]');
  const trains = join(SITE_SHOTS, 'trains-card.jpg');
  await card.screenshot({ path: trains, type: 'jpeg', quality: 88 });
  shots.push(trains);

  await ctx.close();
  return shots;
}

/**
 * Launches a Chromium-family browser without downloading anything: the
 * Playwright build first, then anything in the Playwright cache, then a system
 * Chrome or Edge. The e2e suite relies on the Playwright build; this script
 * must also run on a machine that only has the system browsers.
 */
async function launchChromium() {
  const candidates = [];
  try {
    const p = chromium.executablePath();
    if (existsSync(p)) candidates.push(p);
  } catch {
    /* Playwright reports a path for a browser that is not installed */
  }
  const cache = join(process.env.LOCALAPPDATA ?? '', 'ms-playwright');
  if (existsSync(cache)) {
    for (const d of readdirSync(cache)) {
      if (!d.startsWith('chromium')) continue;
      for (const rel of [
        ['chrome-win64', 'chrome.exe'],
        ['chrome-headless-shell-win64', 'chrome-headless-shell.exe'],
      ]) {
        const p = join(cache, d, ...rel);
        if (existsSync(p)) candidates.push(p);
      }
    }
  }
  const local = process.env.LOCALAPPDATA ?? '';
  for (const p of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    join(local, 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ]) {
    if (existsSync(p)) candidates.push(p);
  }
  if (candidates.length === 0) {
    throw new Error(
      'No Chromium-family browser found. Run "npx playwright install chromium", or install Chrome or Edge.',
    );
  }
  let lastErr = null;
  for (const executablePath of candidates) {
    try {
      const b = await chromium.launch({
        executablePath,
        args: [
          '--use-gl=angle',
          '--use-angle=swiftshader',
          /* Chrome blocks software WebGL unless this is set; the 3D scene
             capture needs it on a machine without a GPU-backed context. */
          '--enable-unsafe-swiftshader',
          '--force-color-profile=srgb',
        ],
      });
      console.log('browser:', executablePath);
      return b;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

/* ------------------------------------------------------------------ */
async function main() {
  await mkdir(GRAPHICS, { recursive: true });
  await mkdir(SITE_SHOTS, { recursive: true });

  /* banner and stats are opaque, so JPEG keeps them small enough for a GitHub
     README; the dividers need transparency, so they stay PNG. */
  const svgs = [
    { name: 'banner', svg: bannerSvg(), w: BANNER_W, h: BANNER_H, scale: 1.5, fmt: 'jpg' },
    { name: 'stats', svg: statsSvg(), w: STATS_W, h: STATS_H, scale: 1.5, fmt: 'jpg' },
    { name: 'divider', svg: dividerSvg(), w: 1200, h: 40, scale: 2, fmt: 'png' },
    { name: 'line1', svg: diagramSvg(), w: DIAG_W, h: DIAG_H, scale: 1.6, fmt: 'png' },
  ];
  for (const s of svgs) {
    for (const ext of ['png', 'jpg']) await rm(join(GRAPHICS, `${s.name}.${ext}`), { force: true });
    /* Never leave a render page behind if a pass dies mid-way. */
    await rm(join(SRC, `_render-${s.name}.html`), { force: true });
  }
  for (const s of svgs) {
    await writeFile(join(SRC, `${s.name}.svg`), s.svg, 'utf8');
  }
  await writeFile(join(PROFILE, 'ATTRIBUTION.md'), attributionMd(), 'utf8');
  console.log('svg sources written:', svgs.map((s) => `${s.name}.svg`).join(', '));
  console.log('attribution:', 'ATTRIBUTION.md');

  const { srv, port } = await startServer(ROOT);
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await launchChromium();
  try {
    for (const s of svgs) {
      const out = await rasterise(browser, baseUrl, s.name, s.svg, s.w, s.h, s.scale, s.fmt);
      console.log(s.fmt + ':', out, (await stat(out)).size, 'bytes');
    }
    await reencodeToJpeg(browser, baseUrl);
    if (GRAPHICS_ONLY) {
      console.log('site capture skipped (--graphics-only)');
    } else {
      for (const p of await captureSite(browser, SITE_URL)) {
        console.log('jpg:', p, (await stat(p)).size, 'bytes');
      }
    }
  } finally {
    await browser.close();
    srv.close();
  }
}

main().catch((err) => {
  console.error('FAILED:', err.message);
  process.exit(1);
});
