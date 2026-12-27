<p align="center">
<img src="assets/brand/logo-app.png" alt="Tabriz Metro logo" width="160">
</p>
<p align="center">
<b>Tabriz Metro Line 1 — bilingual, static, 3D.</b><br>
A fully static Astro website with a Three.js scene, real timetable data, and a JSON API. 62 pages, zero JavaScript frameworks, zero tracking.
</p>
<p align="center">
<img alt="Astro 7.5" src="https://img.shields.io/badge/Astro-7.5-BC52EE?logo=astro&logoColor=white">
<img alt="Three.js 0.188" src="https://img.shields.io/badge/Three.js-0.188-000000?logo=threedotjs&logoColor=white">
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white">
<img alt="Pages" src="https://img.shields.io/badge/Pages-62-4CAF50">
<img alt="Tests" src="https://img.shields.io/badge/Tests-28%20passing-4CAF50">
<img alt="RTL" src="https://img.shields.io/badge/RTL-Persian-F2B544">
</p>
<p align="center">
<a href="https://metrotabriz.loc.cc"><b>Open the website</b></a> · <a href="#fa">فارسی</a> · <a href="https://github.com/saliqeek/tabriz-metro">Android app</a> · <a href="https://github.com/saliqeek/tabriz-metro-website">Source</a> · <a href="https://ir-dev.ir/">Developer</a>
</p>
<p align="center">
<img src="assets/graphics/banner.jpg" alt="Tabriz Metro Line 1 banner" width="100%">
</p>

---

## About

**Tabriz Metro Line 1** is an independent, open-source, bilingual website for Line 1 of the Tabriz urban railway. It gives passengers a real timetable engine, a route planner, a station guide and an interactive 3D view of the 18-station line — built as 62 static pages with no backend and no tracking.

| | |
| --- | --- |
| **Website** | [metrotabriz.loc.cc](https://metrotabriz.loc.cc) |
| **Android app** | [saliqeek/tabriz-metro](https://github.com/saliqeek/tabriz-metro) |
| **Source code** | [saliqeek/tabriz-metro-website](https://github.com/saliqeek/tabriz-metro-website) |
| **Developer** | [Salar Havizari — Iran Developer](https://ir-dev.ir/) |
| **Stack** | Astro 7.5, Three.js 0.188, TypeScript (strict), Cloudflare Workers |
| **Licence** | MIT for code, CC BY-SA 4.0 for archival photos |

Independent project. Not affiliated with, or endorsed by, the Tabriz Urban Railway Organization or Tabriz Municipality.

## Why Tabriz Metro

Tabriz Metro is a bilingual (Persian RTL / English LTR) static website for Line 1 of the Tabriz urban railway. It is built to be fast, accessible, and honest about what it shows — no live tracking, no invented data, no user accounts.

- **Fully static, zero backend.** Astro generates 62 pages at build time. No server code, no database, no user tracking.
- **Real data, clearly sourced.** Timetable, station names and service hours come from the published Line 1 schedule. Coordinates are from OpenStreetMap.
- **Interactive 3D without the weight.** A Three.js WebGL 2 scene shows the full line with animated trains, fallback to a station list when WebGL is unavailable.

## Highlights

| | |
| --- | --- |
| **3D Line 1 scene** | Two tracks, platforms, station gantries, tunnel portals, brick-vault backdrop and girih ground pattern. Trains move on a simulated schedule. Camera auto-fits the full line. |
| **Route planner** | Dijkstra shortest-path with a glowing gold tube on the 3D scene. Works in both the 3D view and a plain list fallback. |
| **Real timetable engine** | Weekday and holiday schedules, headway, first/last departure, trip counts. Next-departure calculation in pure TypeScript. |
| **Bilingual by design** | Persian RTL is the default. English under `/en/`. Full i18n layer with typed shared keys. |
| **Static JSON API** | 10 endpoints under `/api/v1/` with an OpenAPI 3.1 spec. Pre-rendered at build time. |
| **Security headers** | CSP, `nosniff`, `frame-ancestors: none`, restricted `Permissions-Policy`. |
| **Light and dark themes** | System-preference based, no tracking, no cookie. |
| **Accessibility** | `prefers-reduced-motion` support, semantic HTML, alt text on every image. |

## Screenshots

### Website

<p align="center">
<img src="assets/site/site-hero.jpg" width="100%" alt="Tabriz Metro website home page">
</p>
<p align="center">
<img src="assets/site/scene-3d.jpg" width="49%" alt="Three.js 3D scene of Line 1">
<img src="assets/site/trains-card.jpg" width="49%" alt="3-car train card from the 3D scene">
</p>

### Android app

<p align="center">
<img src="assets/screenshots/fa-light-home.jpg" width="19%" alt="Home, Persian light">
<img src="assets/screenshots/fa-light-map.jpg" width="19%" alt="Line map, Persian light">
<img src="assets/screenshots/fa-light-timetable.jpg" width="19%" alt="Timetable, Persian light">
<img src="assets/screenshots/fa-light-trip.jpg" width="19%" alt="Trip planner, Persian light">
<img src="assets/screenshots/fa-light-stations.jpg" width="19%" alt="Stations, Persian light">
</p>
<p align="center">
<img src="assets/screenshots/fa-dark-home.jpg" width="19%" alt="Home, Persian dark">
<img src="assets/screenshots/fa-dark-map.jpg" width="19%" alt="Line map, Persian dark">
<img src="assets/screenshots/fa-dark-timetable.jpg" width="19%" alt="Timetable, Persian dark">
<img src="assets/screenshots/fa-dark-trip.jpg" width="19%" alt="Trip planner, Persian dark">
<img src="assets/screenshots/fa-dark-stations.jpg" width="19%" alt="Stations, Persian dark">
</p>
<p align="center">
<img src="assets/screenshots/en-light-home.jpg" width="19%" alt="Home, English light">
<img src="assets/screenshots/en-light-map.jpg" width="19%" alt="Line map, English light">
<img src="assets/screenshots/en-light-timetable.jpg" width="19%" alt="Timetable, English light">
<img src="assets/screenshots/en-dark-home.jpg" width="19%" alt="Home, English dark">
<img src="assets/screenshots/en-dark-map.jpg" width="19%" alt="Line map, English dark">
</p>

## Line 1

<p align="center">
<img src="assets/graphics/line1.png" alt="Line 1 schematic with 18 bilingual station names" width="100%">
</p>

| # | Station | English | Hub |
|---:|---|---|---|
| 1 | ائل گؤلی | Eyl Goli | |
| 2 | سهند | Sahand | |
| 3 | امام رضا (ع) | Emam Reza | |
| 4 | خیام | Khayyam | |
| 5 | ۲۹ بهمن | 29 Bahman | |
| 6 | استاد شهریار | Ostad Shahriar | |
| 7 | دانشگاه | Daneshgah (University) | |
| 8 | آبرسان | Abrasan | |
| 9 | سالار ملی (قطب) | Salar Melli (Qotb) | ● |
| 10 | شهید بهشتی (ره) | Shahid Beheshti | |
| 11 | میدان ساعت | Meydan-e Sa'at | |
| 12 | میدان کهن | Meydan-e Kohan | |
| 13 | قونقا | Qonqa | |
| 14 | گازران | Gazran | |
| 15 | لاله | Laleh | |
| 16 | امام حسین (ع) | Emam Hossein | |
| 17 | شهید باکری | Shahid Bakri | |
| 18 | نور | Noor | |

| Service | Headway | Trips to Noor | Trips to Eyl Goli | Time span |
|---|---:|---:|---:|---|
| Weekdays (Sat–Thu) | 15 min | 60 | 61 | 05:55–21:15 |
| Friday & holidays | 16 min | 49 | 50 | 07:30–20:44 |

## Archival photos

<p align="center">
<img src="assets/photos/tabriz-metro-khayam-2018-1440.jpg" width="30%" alt="Train leaving Khayyam station">
<img src="assets/photos/tabriz-metro-ostad-shahriar-bridge-2015-960.jpg" width="30%" alt="Metro on the Ostad Shahriar bridge">
<img src="assets/photos/tabriz-metro-interior-2015-960.jpg" width="30%" alt="Metro carriage interior">
</p>
<p align="center">
<img src="assets/photos/tabriz-metro-khayyam-platform-2015-960.jpg" width="30%" alt="Khayyam platform">
<img src="assets/photos/tabriz-saat-tower-2014-960.jpg" width="30%" alt="Saat Tower">
<img src="assets/photos/tabriz-blue-mosque-2012-960.jpg" width="30%" alt="Blue Mosque of Tabriz">
</p>

Photos are archival. Full attribution in [ATTRIBUTION.md](ATTRIBUTION.md).

## Getting started

```bash
git clone https://github.com/saliqeek/tabriz-metro-website.git
cd tabriz-metro-website
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build all 62 static pages |
| `npm run test` | Unit tests (Vitest) |
| `npm run check` | TypeScript check (astro check) |
| `npm run preview` | Preview the production build |

## Project structure

```
src/components/     Astro components: V9, 3D network, stations, timetable
src/scripts/        16 client scripts: 3D controller, Three.js scene
src/utils/          7 pure modules: timetable, trains, routing, i18n
src/i18n/fa/        Persian content layer
src/i18n/en/        English content layer
src/data/           Timetable, station geo, holidays, media manifest
src/styles/         12 stylesheets
public/api/v1/      Static JSON endpoints + OpenAPI 3.1
docs/               Design, engineering, research, QA documentation
profile/            This profile package
```

## Tech

Astro 7.5 · Three.js 0.188 · TypeScript (strict) · Vitest · Playwright · Wrangler (Cloudflare Workers). Fonts: Vazirmatn and Manrope under SIL OFL 1.1.

## Credits

Designed and developed by **[Salar Havizari (Iran Developer)](https://ir-dev.ir/)**.

© 2026 Salar Havizari (Iran Developer). Website code and original artwork are MIT licensed. The app logo, screenshots and Vazirmatn font come from the [`tabriz-metro`](https://github.com/saliqeek/tabriz-metro) app repo and keep their own rights. Archival photographs are CC BY-SA 4.0 by their authors — NicholasNCE, AmirAK, Ehsanurmia and Neeku Shamekhi, via Wikimedia Commons (see [ATTRIBUTION.md](ATTRIBUTION.md)). Station coordinates © OpenStreetMap contributors, ODbL.

Independent project. Not affiliated with, or endorsed by, the Tabriz Urban Railway Organization or Tabriz Municipality.

---

<a name="fa"></a>

<div dir="rtl">

## مترو تبریز — خط یک

**درباره:** وب‌سایت مستقل، متن‌باز و دوزبانهٔ خط یک مترو تبریز برای مسافران است؛ با جدول حرکت واقعی، برنامه‌ریز مسیر، راهنمای ایستگاه‌ها و نمای سه‌بعدی تعاملی ۱۸ ایستگاه. ۶۲ صفحهٔ ایستا، بدون بک‌اند و بدون ردیابی.

**سایت:** [metrotabriz.loc.cc](https://metrotabriz.loc.cc)

- **کاملاً ایستا.** Astro همهٔ صفحات را در زمان ساخت تولید می‌کند.
- **دادهٔ واقعی.** جدول حرکت، نام ایستگاه‌ها و ساعات سرویس از جدول منتشرشدهٔ خط یک.
- **صحنهٔ سه‌بعدی.** Three.js و WebGL 2 با قطارهای متحرک شبیه‌سازی‌شده.

### جدول حرکت

| سرویس | فاصله | بازه |
|---|---:|---|
| روزهای عادی | ۱۵ دقیقه | ۰۵:۵۵ تا ۲۱:۱۵ |
| جمعه و تعطیلات | ۱۶ دقیقه | ۰۷:۳۰ تا ۲۰:۴۴ |

### لینک‌ها

- [وب‌سایت](https://metrotabriz.loc.cc)
- [اپ اندروید](https://github.com/saliqeek/tabriz-metro)
- [مخزن سایت](https://github.com/saliqeek/tabriz-metro-website)
- [توسعه‌دهنده](https://ir-dev.ir/)

این وب‌سایت و پروفایل توسط **سالار حاویزری ([Iran Developer](https://ir-dev.ir/))** طراحی و ساخته شده است.

© ۱۴۰۵ / ۲۰۲۶ سالار حاویزری. کد سایت و طرح‌های اصلی با مجوز MIT منتشر شده‌اند. لوگو و تصاویر اپ از مخزن [`tabriz-metro`](https://github.com/saliqeek/tabriz-metro) آمده‌اند و حقوق خودشان را دارند. عکس‌های آرشیوی با مجوز CC BY-SA 4.0 از نویسندگانشان (NicholasNCE، AmirAK، Ehsanurmia، Neeku Shamekhi) از طریق ویکی‌مدیا کامنز است؛ جزئیات در [ATTRIBUTION.md](ATTRIBUTION.md). مختصات ایستگاه‌ها © مشارکت‌کنندگان OpenStreetMap با مجوز ODbL.

> این پروژه مستقل است و وابسته به سازمان حمل‌ونقل ریلی شهرداری تبریز یا شهرداری تبریز نیست و توسط آن‌ها تأیید نشده است.

</div>