# V8 API & Integration

Date: 26 December 2026. Scope: data consistency between the website, the static API v1 and the (unavailable) Android app source.

## 1. What changed in data usage

No API breaking change. API v1 remains 27 static JSON files under `/api/v1/`.

The new V8 UI reads the same single source of truth as the existing pages and API:

| UI | Source | Path |
|---|---|---|
| Quick access | routes + i18n | no data file |
| Station atlas rail | `stations` from `src/data/line.ts` | same as API `/api/v1/stations.json` |
| Station page active rail | same `stations.ts` + timetable first/last | same as API `/api/v1/stations/{id}.json` |
| Service day chart | `timetable.schedules.weekday/holiday.directions` | same as `/api/v1/timetables.json` |
| Service alerts | `src/data/metro-service-closures.json` | same as `/api/v1/service-alerts.json` (12 closure rows; `liveFeed: false`) |
| Fares ticket stubs | `src/i18n/{fa,en}/guide.ts` | same facts as `/api/v1/config.json` service fares (guide copy is the authored source) |

The API files themselves were not edited in V8. The existing contract tests (`tests/e2e/v7.spec.ts`) still pass: network, lines, 18 stations, timetables, service alerts, config, OpenAPI, 404 for unknown station id.

## 2. Contract and versioning (unchanged)

- URL version + `meta.apiVersion = "v1"`.
- `meta.dataVersion` = Android source commit; `meta.lastUpdated` = sync date; `meta.generatedAt` = build date; `meta.sources`.
- Stable station IDs (`eyl-goli` … `noor`) and line ID (`line-1`).
- Read-only static JSON, same-origin, no auth, no user input reaching a server.
- `public/_headers`: `Cache-Control: public, max-age=3600` and `X-API-Version: v1` for `/api/v1/*` (host-applied; preview server does not apply `_headers`).

## 3. Data integrity rules followed in V8

- Station order and names are never re-typed in components; `StationRail`, `Network3D`, `LineExplorer` and the timetable all read the shared timetable/stations data.
- 12 closure rows are rendered from JSON; no alert copy was invented. Empty state says no announced closure is recorded; it does not claim normal service.
- Service-day bars use only first/last departure times from the timetable; the “now” marker uses Asia/Tehran time and is explicitly not a train position.
- Fares and hours in the guide keep their source lines and check date; V8 only changed their visual presentation.
- No facility, nearby-place, fare or service alert was added without a source.

## 4. Website ↔ Android status

- **BLOCKED / NOT VERIFIED.** The Android repository and manifest were not present in this workspace in V7 or V8. No app code was read, changed, built or tested.
- The contract offered to the app remains: shared stable IDs, `/api/v1/stations.json` + `meta.dataVersion` for stale-copy detection, and the same timetable JSON the app already bundles.
- Deep links (`https://metrotabriz.loc.cc/stations/{id}/`) remain a proposal; no `assetlinks.json` or intent filters were added because the manifest could not be checked.
- On the web side, station pages and the schedule deep link (`/schedule/?station=<id>`) work; the schedule deep link preselects a station in the browser.

## 5. Offline and caching

- Website offline Service Worker: **NOT STARTED**. The site relies on host caching; HTML is server-rendered and works without JavaScript apart from interactive tools.
- Android offline behaviour: unchanged and not re-tested.
- If a website Service Worker is added later, it must version caches against `meta.generatedAt` and avoid caching `/api/v1/*` beyond the HTTP policy.

## 6. Admin / write API — still proposed only

No backend runtime, database, auth or write endpoint exists. The design in `docs/engineering/DATA-ARCHITECTURE.md` §7 (Cloudflare Worker + D1 + owner auth, validation, audit log, `dataVersion` bump) remains a proposal. No admin buttons were added to the website.

## 7. Security notes

- No secrets were added to source or client code. The full app logo derivatives are public brand assets.
- CSP in `public/_headers` is unchanged; new scripts are bundled same-origin and use no inline third-party code.
- A temporary WebGPU prototype was run outside the repository build; it is not shipped and adds no dependency.
