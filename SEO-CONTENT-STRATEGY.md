# SEO & Content Strategy — Tabriz Metro Website (V5)

Scope: the independent Tabriz Metro website (Persian default at `/`, English at `/en/`). This document records the strategy, the research it rests on, what was executed, and what remains outside the site's reach. All facts on the site keep the rule: no invented numbers, no fake reviews, no claim of official affiliation.

## 1. Who the site serves

| Audience | Question they arrive with | Page that answers it |
|---|---|---|
| Daily Line 1 riders | "When is the next train from my station?" | Home next-train demo, `/schedule/`, station pages |
| First-time / occasional riders | "What is Line 1, where does it stop, how do I use it?" | Home archive and line explorer, `/stations/`, `/how-it-works/` |
| Tourists and new arrivals | "Hours, ticket price, airport, which lines actually run?" | `/guide/` (new) |
| People looking for the app | "Is there an offline app for Tabriz Metro? Is it safe?" | `/`, `/features/`, `/download/`, `/privacy/` |
| Users needing help | "A time was wrong / I found a bug" | `/support/`, `/faq/` |
| Researchers and rights holders | "Where do the photos and data come from?" | `/credits/`, `/about/` |

## 2. Qualitative keyword map

No keyword-tool data was available, so this map records **intent and fit only**; it contains no volumes, difficulty scores or rankings.

| Query cluster (Persian; English equivalents exist) | Intent | Page that serves it | Status |
|---|---|---|---|
| مترو تبریز، مترو تبریز ساعت کاری، قیمت بلیت مترو تبریز، خط ۲ مترو تبریز | Informational | `/guide/` | **New in V5**, sourced and dated |
| جدول حرکت مترو تبریز، زمان‌بندی مترو تبریز، اولین و آخرین قطار | Informational / tool | `/schedule/` (per-station HTML tables, no PDF) | Existing, already stronger than official PDFs |
| ایستگاه‌های خط یک مترو تبریز، ایستگاه مترو خیام / میدان ساعت / ائل گلی | Navigational + local | `/stations/` and 18 station pages | Existing; station pages now open with an archive photo where one exists |
| نقشه مترو تبریز، خط یک مترو تبریز روی نقشه | Informational | `/stations/line-explorer` section on `/` (`#line`), `/features/` | Existing interactive explorer |
| برنامه مترو تبریز، اپلیکیشن مترو تبریز بدون اینترنت | Navigational | `/`, `/features/`, `/download/` | Existing |
| راهنمای استفاده از مترو تبریز، نحوه استفاده از برنامه | Informational | `/how-it-works/`, `/guide/` | Existing + new guide section |
| خرید بلیت، شارژ کارت مترو تبریز | Transactional | — | **Deliberately not targeted**: the site cannot fulfil it and should not look like a ticket seller |

### Why `/guide/` was added

Research on search results for «مترو تبریز» and «نقشه مترو تبریز» showed that the operator publishes hours and fares as news posts and timetables as PDFs, while many travel-blog pages carry stale hours (06:30–20:00) or mix planned stations with operating ones. A dated, sourced, HTML page in Persian was the clearest content gap the site could fill truthfully.

The guide covers: Line 1 facts, latest officially announced hours, the official 1404 fare plus the reported (unconfirmed) 1405 fare, the status of Lines 2–4, new station entrances, the accessibility caveat, "does the metro go to the airport" (no), and the full source list with a check date. Conflicting official statements are shown, not hidden. It is a **reference page**, not a substitute for the app or for official notices, and it repeats the independence notice.

## 3. Page architecture (bilingual, 62 built pages)

| Page | Role | Primary intent | V4/V5 action |
|---|---|---|---|
| `/` · `/en/` | Story + tool hub | Brand, next train, line | V4: archive rail added; values grid, scenarios section, feature-card grid and "why this app" chapter removed; chapters renumbered. V5: sourced guide teaser band added |
| `/guide/` · `/en/guide/` | Passenger reference | Hours, fares, lines, access | **New in V5** |
| `/stations/` · `/en/stations/` | Index of 18 stations | Station lookup | Unchanged (still searchable, filterable) |
| `/stations/<id>/` (18 × 2) | Station detail | One station, neighbours, departures | V4: six pages (Eyl Goli, Sahand, Emam Reza, Khayyam, 29 Bahman, Ostad Shahriar) open with their archive entrance photo + credit; others keep the plain head |
| `/schedule/` | Timetable, planner, calculator | Departures | Unchanged |
| `/features/` | All nine features with real screenshots | App evaluation | Unchanged |
| `/how-it-works/` | Using the app | Onboarding | Unchanged |
| `/faq/` | App questions + `FAQPage` data | Support deflection | Unchanged |
| `/about/`, `/support/`, `/privacy/`, `/download/`, `/credits/` | Trust, help, legal, download, attribution | Various | Unchanged; footer now links to the guide |
| `/404.html`, `/en/404/` | Error recovery | — | `noindex` verified |

## 4. Metadata rules

- One unique `<title>` per page (≤ 75 characters, checked), Persian brand form «مترو تبریز» and English «Tabriz Metro».
- One unique meta description per page (70–170 characters, checked) written as a sentence, not a keyword list.
- `canonical` on every page equals its own URL; trailing slash enforced by Astro.
- `hreflang`: `fa-IR`, `en`, `x-default` (Persian) on every indexable page and in the sitemap. V5 removed a duplicated fourth hreflang link that pointed to the same URL as `en` and added `x-default` to station entries in the sitemap.
- Open Graph and Twitter card on every page; V5 added `og:locale:alternate` and `og:image:alt`.
- `<html lang="fa-IR" dir="rtl">` or `lang="en" dir="ltr"`.

## 5. Structured data (verified valid JSON in the built HTML)

| Where | Types | Notes |
|---|---|---|
| Home (both languages) | `SoftwareApplication` + `WebSite` in one `@graph` | App is described as a free Android travel app by an individual author; no ratings, no aggregateRating, no operating-system claims beyond "Android 7.0+" |
| Guide | `FAQPage` | Matches the five visible Q&A items on the page |
| FAQ page | `FAQPage` | Matches the visible questions |
| Any page with breadcrumbs (station pages, guide, FAQ, about, features…) | `BreadcrumbList` emitted by the `Breadcrumbs` component | Mirrors the visible trail; no hidden breadcrumbs |

Not used: `Organization` for the metro operator (the site is not the operator), fake `LocalBusiness`, `Review`/`AggregateRating` (no verified reviews), or `HowTo`/`VideoObject` without matching content.

## 6. Internal linking

- Header: Home, Features, Line (home `#line`), Stations, Schedule, How to Use, About. Footer "Explore": **Guide**, Stations, Schedule, Line.
- Home: hero → download and features; archive plates → each station page; guide teaser → three guide anchors and full guide; features → `/features/`; FAQ preview → `/faq/`.
- Guide: stations list, schedule, download, operator website (external, labelled), sources (external, dated).
- Station pages: previous/next station, trip planner, breadcrumbs.
- Every page is reachable from the footer or header; no orphan pages. Verified by the "internal links resolve" e2e test and the built-HTML audit (no empty `href`).

## 7. Technical SEO checks run (built `dist/`)

- 62 pages: exactly one `<h1>` each, title/description present and unique, canonical correct, hreflang set `fa-IR,en,x-default`, JSON-LD parses, every `<img>` has an `alt` attribute, no empty links, 404 pages `noindex`.
- `robots.txt`: allows all, points to sitemap. `sitemap.xml`: 60 indexable URLs (12 pages × 2 + 36 stations), each with `fa-IR`, `en`, `x-default` alternates.
- Main content is server-rendered static HTML; no SPA shell, no client-side-only content.
- No redirects exist (static host serves trailing-slash directories); 404 page tested.

## 8. Not done, and why

- **No Search Console / Bing verification, no indexing requests, no deployment.** These need owner access and an explicit deploy decision; the site is ready for them (`SITE_URL` must be set to the production domain at build time).
- **No keyword volumes, rankings, traffic or Core Web Vitals field data.** Not measurable from this environment; only lab measurements on a local preview are reported.
- **No "how to reach X by metro" landmark pages.** Research found conflicting answers for the Blue Mosque and unverified distances for the airport/railway station. Only the verified fact "Line 1 does not serve the airport or railway station" is published.
- **No ticket-purchase content.** It is transactional intent the site cannot honestly satisfy.
