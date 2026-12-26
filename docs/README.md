# Documentation

Project documentation, grouped by topic. The repo root keeps only `README.md`; everything
else lives here.

Every doc is a record of a decision that was made and checked, not a plan. Where a doc
states a number (payload, page count, test count), that number was measured at the time
written in the file. If the number has since changed, fix the doc in the same commit.

## design/ — visual language (10)

| File | Topic |
|---|---|
| [design/DESIGN-SYSTEM.md](design/DESIGN-SYSTEM.md) | Tokens, type, components, motion, RTL/LTR rules |
| [design/V8-DESIGN-SYSTEM.md](design/V8-DESIGN-SYSTEM.md) | V8 design system additions |
| [design/V9-DESIGN-SYSTEM.md](design/V9-DESIGN-SYSTEM.md) | V9 token additions |
| [design/ART_DIRECTION.md](design/ART_DIRECTION.md) | V2 art direction: photo-first hero, Tabriz motifs, motion |
| [design/CREATIVE-DIRECTION.md](design/CREATIVE-DIRECTION.md) | V4/V5 concept: "The Line, in Its Own Pictures" |
| [design/V9-CREATIVE-DIRECTION.md](design/V9-CREATIVE-DIRECTION.md) | V9 art direction and concept |
| [design/DESIGN-DECISIONS.md](design/DESIGN-DECISIONS.md) | V3 decisions: hero, archival dating, CSS grading |
| [design/MOTION-SPEC.md](design/MOTION-SPEC.md) | V3 motion levels, timings, reduced-motion |
| [design/V9-MOTION-SYSTEM.md](design/V9-MOTION-SYSTEM.md) | V9 motion levels and reduced-motion |
| [design/VISUAL_AUDIT.md](design/VISUAL_AUDIT.md) | V1 inspection findings that drove the redesign |

## engineering/ — how it is built (10)

| File | Topic |
|---|---|
| [engineering/DEPLOYMENT.md](engineering/DEPLOYMENT.md) | Hosting, Cloudflare Workers, wrangler, custom domain |
| [engineering/TESTING.md](engineering/TESTING.md) | Commands, coverage, CI |
| [engineering/DATA-ARCHITECTURE.md](engineering/DATA-ARCHITECTURE.md) | Data pipeline and source-of-truth rules |
| [engineering/PERFORMANCE-BUDGET.md](engineering/PERFORMANCE-BUDGET.md) | Measured media payload and budgets |
| [engineering/AGENT-ECOSYSTEM.md](engineering/AGENT-ECOSYSTEM.md) | Agent skill ecosystem overview |
| [engineering/V8-API-INTEGRATION.md](engineering/V8-API-INTEGRATION.md) | V8 JSON API integration |
| [engineering/V8-3D-ARCHITECTURE.md](engineering/V8-3D-ARCHITECTURE.md) | V8 3D scene architecture |
| [engineering/V9-3D-ARCHITECTURE.md](engineering/V9-3D-ARCHITECTURE.md) | 3D scene: geometry, camera, train engine, fallback |
| [engineering/V8-SECTION-SPECS.md](engineering/V8-SECTION-SPECS.md) | V8 per-section specs |
| [engineering/V9-SECTION-SPECS.md](engineering/V9-SECTION-SPECS.md) | V9 per-section specifications |

## research/ — sources and claims (6)

| File | Topic |
|---|---|
| [research/REFERENCE-RESEARCH.md](research/REFERENCE-RESEARCH.md) | V4/V5 references and imagery sources |
| [research/RESEARCH-AND-ART-DIRECTION.md](research/RESEARCH-AND-ART-DIRECTION.md) | Reference research and original direction |
| [research/V9-HISTORICAL-RESEARCH.md](research/V9-HISTORICAL-RESEARCH.md) | Tabriz landmark research for the silhouette layer |
| [research/CONTENT-SOURCE.md](research/CONTENT-SOURCE.md) | Every claim and its source; open owner items |
| [research/SEO-CONTENT-STRATEGY.md](research/SEO-CONTENT-STRATEGY.md) | Audience, keyword map, page architecture, structured data |
| [research/REPOSITORY-DISCOVERY.md](research/REPOSITORY-DISCOVERY.md) | Repo discovery notes |

## assets/ — licences and provenance (5)

| File | Topic |
|---|---|
| [assets/ASSET-CREDITS.md](assets/ASSET-CREDITS.md) | Fonts, logo, screenshots, map attribution |
| [assets/ASSET-LICENSES.md](assets/ASSET-LICENSES.md) | CC BY-SA 4.0 obligations and how each is met |
| [assets/V9-ASSET-LICENSES.md](assets/V9-ASSET-LICENSES.md) | V9 asset licences |
| [assets/ASSET_SOURCES.md](assets/ASSET_SOURCES.md) | Provenance and licence of every screenshot, font and artwork |
| [assets/RESOURCE-REGISTER.md](assets/RESOURCE-REGISTER.md) | V3 register of every media asset checked on Wikimedia Commons |

## reports/ — build reports and QA (10)

| File | Topic |
|---|---|
| [reports/V7-REPORT.md](reports/V7-REPORT.md) | V7 build report |
| [reports/V8-REPORT.md](reports/V8-REPORT.md) | V8 build report |
| [reports/V9-REPORT.md](reports/V9-REPORT.md) | V9 build report |
| [reports/V8-EDITORIAL-REPORT.md](reports/V8-EDITORIAL-REPORT.md) | V8 editorial report |
| [reports/V9-ACCESSIBILITY-REPORT.md](reports/V9-ACCESSIBILITY-REPORT.md) | Accessibility audit |
| [reports/V9-PERFORMANCE-REPORT.md](reports/V9-PERFORMANCE-REPORT.md) | Payload and budget |
| [reports/V9-RESPONSIVE-QA.md](reports/V9-RESPONSIVE-QA.md) | Responsive QA notes |
| [reports/V8-RELEASE-CHECKLIST.md](reports/V8-RELEASE-CHECKLIST.md) | V8 pre-release checks |
| [reports/V9-RELEASE-CHECKLIST.md](reports/V9-RELEASE-CHECKLIST.md) | V9 pre-release checks |
| [reports/PRODUCTION-LOG.md](reports/PRODUCTION-LOG.md) | What was done in V4/V5, tools, checks, gaps |

## media/ — photographs and media handling (6)

These came from the V3 media pass. [media/PHOTO-CREDITS.md](media/PHOTO-CREDITS.md) is
the per-photo attribution record. [assets/ASSET-CREDITS.md](assets/ASSET-CREDITS.md) is
the consolidated site inventory for fonts, logo, screenshots and map attribution. They
are two different files, and the agent skills name both.

| File | Topic |
|---|---|
| [media/VISUAL-CONTENT-STRATEGY.md](media/VISUAL-CONTENT-STRATEGY.md) | V3 visual content strategy |
| [media/SHOT-LIST.md](media/SHOT-LIST.md) | V3 shot list |
| [media/PHOTO-CREDITS.md](media/PHOTO-CREDITS.md) | Per-photo attribution record |
| [media/MEDIA-GUIDELINES.md](media/MEDIA-GUIDELINES.md) | Media handling rules |
| [media/CONTENT-GAPS.md](media/CONTENT-GAPS.md) | Known content gaps, including the missing video |
| [media/VISUAL-QA-REPORT.md](media/VISUAL-QA-REPORT.md) | V3 visual QA results |

## Where a new doc belongs

- A rule about how something must look or move → `design/`
- A rule about how the site is built, shipped, tested or measured → `engineering/`
- An external source, or a claim traced back to it → `research/`
- A licence, an attribution record, or asset provenance → `assets/`
- A record of what a version did, or an audit result → `reports/`
- Anything about photographs and how they are handled → `media/`

Do not add a doc to the repo root. Do not add a version prefix (`V10-`) to a topic that
already has one; extend the existing file and say which version the section covers.

## Related

- [../README.md](../README.md) — the site itself: pages, data, the 3D scene, the train engine
- `.agents/skills/` — eight project-local agent skills; each `SKILL.md` points back here
