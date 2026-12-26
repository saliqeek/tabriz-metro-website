# Agent Ecosystem Report — V6

Date: 26 December 2026. Scope: the environment used to plan, research, implement and test the V6 transformation of the Tabriz Metro website. Only observed capabilities are listed; nothing here was installed that is not in the table.

## 1. Execution environment

| Capability | Status | Evidence |
|---|---|---|
| Runtime | Freebuff Desktop coding agent (Buffy) on Windows, Git Bash; workspace is the local project folder | Session workspace and tools |
| Terminal / npm / Python | Available | `npm run build`, `npm run check`, `npm run test`, `npx playwright test` ran; `python -m pip install --user fonttools` succeeded |
| File read / edit | Available (read, write, exact replace) | V6 edits to 8 source files + 3 new files |
| Web + GitHub research | Available | `web_search` / `read_url`; `researcher-web` subagent |
| Parallel subagents | **One type only:** `researcher-web`; up to 6 per call; cannot edit files | Two research subagents ran in parallel for V6 |
| Register new subagent types | **Not available** | No tool exposes agent registration |
| Project skills | Available: Markdown skills in `.agents/skills/<name>/SKILL.md` with YAML `name` + `description`, optional `references/` | 6 existing skills read this phase; 1 new skill added |
| MCP servers | **Not available in this session** | No tool or config path to register MCP servers was exposed |
| Browser automation + screenshots | Available | Playwright 1.66 with installed Chrome channel; screenshots inspected visually |
| Image viewing | Available in batches of up to 4 images | V6 QA screenshots were read and reviewed |
| Image generation | Not used | Not needed: no AI-generated Tabriz imagery is allowed by the art direction |
| Paid services / APIs | None used | All tools free; no keys or accounts created |
| Real mobile GPU / Safari / Firefox run | **Not available** | Tests run on desktop Chrome + Chrome Pixel 7 emulation only |

## 2. Specialist roles in this phase

Native sub-agents beyond `researcher-web` cannot be registered, so the 14 specialist roles were run as lenses inside one orchestration workflow, backed by project skills, two research subagents and real checks. This is an honest description: no separate agents were created.

| Role | How it was performed | Output |
|---|---|---|
| 01 Executive Creative Director | Orchestrator: chose directions, made final calls | 3 directions evaluated, 1 selected (`docs/design/CREATIVE-DIRECTION.md` §9) |
| 02 Research & Inspiration Hunter | `researcher-web` subagent A (animation, 3D, components) | `docs/research/REPOSITORY-DISCOVERY.md` |
| 03 Art Director & Brand Identity | Orchestrator + `tabriz-metro-art-direction` skill | Rosette, frieze, route steps; tokens unchanged |
| 04 UI/UX Architect | Orchestrator: replaced the generic step-card grid with a route timeline | `RouteSteps.astro` |
| 05 Motion Design Director | Orchestrator + `motion-choreography` skill | New timings in `docs/design/MOTION-SPEC.md` |
| 06 3D / WebGL Engineer | `researcher-web` subagent A + `metro-threejs-scene` skill | three.js/OGL evaluated; CSS/SVG depth chosen |
| 07 Component Repository Specialist | Subagent A; registries screened | Tier table; nothing imported |
| 08 Generative Graphics & Asset Designer | Orchestrator: hand-authored SVG geometry | `Ornament.astro`, hero rosette; skill `tabriz-ornament-system` |
| 09 Creative Frontend Engineer | Orchestrator: Astro + CSS + TS edits | Build 62 pages, check 0 errors |
| 10 Performance Specialist | Orchestrator: Playwright transfer measurement; WOFF2 conversion | Fonts 393 KB → 174 KB on home |
| 11 Accessibility Specialist | Orchestrator: reduced-motion computed check, keyboard e2e tests, ARIA on ornaments | 23 unit + 42 e2e tests pass |
| 12 Visual QA & Browser Testing | Orchestrator + `visual-qa` skill; Playwright at 6 widths, screenshots read | `docs/media/VISUAL-QA-REPORT.md` (V6 section) |
| 13 License & Security Auditor | `asset-license-audit` skill; licence column in discovery report | No new runtime dependency; OFL fonts only |
| 14 Cultural & Architectural Researcher | `researcher-web` subagent B (Tabriz motifs, with sources) | `tabriz-ornament-system/references/geometry.md` |

## 3. Project skill library (`.agents/skills/`)

| Skill | Status | Use in V6 |
|---|---|---|
| `asset-license-audit` | existing | Licence checks, WOFF2 derivative of OFL Vazirmatn |
| `metro-threejs-scene` | existing | WebGL rule; hero depth layer stays CSS/SVG |
| `motion-choreography` | existing | 3 motion levels, timings, reduced motion |
| `persian-rtl-design` | existing | Logical properties, Persian digits, RTL screenshots |
| `tabriz-metro-art-direction` | existing, updated with V6 pointer | Ornament and route-step rules |
| `visual-qa` | existing | Viewport matrix, screenshot review |
| `tabriz-ornament-system` | **new** (`SKILL.md` + `references/geometry.md`) | Original geometry, usage limits, accessibility, verification |

## 4. Open-source skills and MCP — assessment

- **Agent Skills format** (`agentskills/agentskills`, Apache-2.0 code / CC-BY-4.0 spec): matches the directory convention this project already uses; no format change needed.
- **External skill collections** (vercel-labs/agent-skills MIT, Owl-Listener/designer-skills MIT, pbakaus/impeccable Apache-2.0, bergside/awesome-design-skills MIT): usable as reading references. None were copied because this project's own skills are more specific and already encode its rules; the frontend-design skill in anthropics/skills was skipped for unclear licensing (see discovery report).
- **MCP servers** (GitHub, browser, screenshot, filesystem, design search): not installable here (no MCP registration tool). Their useful functions were covered by existing tools: Playwright for browser/screenshots, `researcher-web` for GitHub discovery, local file tools for the workspace. No credentials were sent anywhere.

## 5. Local tooling installed

| Tool | Where | Why | Project dependency? |
|---|---|---|---|
| `fonttools` 4.69.1 + existing `brotli` | User Python site-packages (`pip install --user`) | One-off conversion of 5 Vazirmatn TTF files to WOFF2 | No; helper script removed after use |
| Nothing via npm | — | — | `package.json` unchanged |

## 6. Capabilities that were unavailable, and how the work adapted

- **No general-purpose editing subagents** → specialists worked as documented review lenses; the orchestrator made and verified every change.
- **No MCP** → browser automation, research and file inspection used the built-in tools.
- **No image generation** → all new graphics are authored SVG; nothing is presented as a photograph.
- **No device lab** → responsive checks use Playwright viewports and Chrome device emulation; real low-end GPU performance remains unmeasured and is listed as a future check.
