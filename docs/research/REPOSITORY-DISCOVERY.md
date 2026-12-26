# Repository Discovery Report — V6

Date: 26 December 2026. Researched with the `researcher-web` subagent (two parallel runs: animation/3D/components, and agent skills/Tabriz motifs), then checked against the project stack: **Astro static site, no React, no Tailwind, photo-first hero, no WebGL dependency unless a real need is proven** (`.agents/skills/metro-threejs-scene`).

## 1. Method and volume

- **33 candidates screened** across animation, 3D/WebGL, UI components/registries, design/motion skills and agent-skill collections. Twelve were the brief's starting points; the rest were found through GitHub topics, READMEs, licences and bundle analyses.
- Each candidate was tagged **Tier A** (implement now), **Tier B** (valuable, keep for a measured need), **Tier C** (reference only) or **Rejected**.
- Licences and activity were checked from the repositories (or their READMEs/package metadata); **bundle sizes are as reported by the subagent or third-party analyses** unless marked "measured". Sizes not verified are marked "n/v".
- **Outcome: 0 runtime npm packages installed.** The winning techniques were rebuilt with native CSS/SVG/TS (tier "rebuilt" per Part 9). One Python tool (`fonttools`) was used locally to convert existing OFL fonts to WOFF2.

## 2. Candidate matrix

### Animation

| Repository | Licence | Activity / cost | Stack fit | Tier | Reason |
|---|---|---|---|---|---|
| [motiondivision/motion](https://github.com/motiondivision/motion) | MIT | active; `motion/mini` ≈ 3.2 KB gz (reported) | framework-agnostic | **B** | Smallest credible JS animation library. Not installed: CSS transitions + WAAPI cover every V6 motion; first pick if JS springs are ever needed |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | MIT | v4.5 active; ≈ 24.5 KB gz claimed, ≈ 41 KB gz measured by a third party | vanilla OK | B | Good WAAPI alternative; extra weight with no unmet need |
| [greensock/GSAP](https://github.com/greensock/GSAP) | GSAP Standard License (free, custom, not OSI; Webflow) | v3.15.1 active; core ≈ 27 KB gz (reported) | vanilla OK | Rejected | Non-OSI licence, plus the project motion rule: no new engine without measured need |
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | MIT | active; ≈ 5.8 KB gz (reported) | vanilla OK | Rejected | Smooth-scroll inertia changes native scrolling; a11y and skill conflict ("no scroll hijacking") |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | core Apache-2.0; studio AGPL | stale | editor tool | Rejected | No timeline editor workflow; AGPL studio |
| mojs/mojs | MIT | low maintenance; size n/v | vanilla | Rejected | Unmaintained for our needs |
| Popmotion | MIT | dormant | vanilla | Rejected | Superseded by Motion |
| [maxwellito/vivus](https://github.com/maxwellito/vivus) | MIT | dormant | vanilla | Rejected | SVG stroke animation is done natively (`stroke-dashoffset`, already in hero) |
| [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) | MIT runtime | active; 222–648 KB (reported) + free-tier splash | runtime + .riv files | Rejected | Weight; requires proprietary authoring tool; no .riv assets |
| jaydickinson/free-gsap-effects | n/v | snippet collection | GSAP + React patterns | Rejected | Depends on GSAP; nothing not achievable in CSS |
| CSS scroll-driven animations (platform) | web standard | Baseline newly available 27 Oct 2026 (reported) | native | **A (adopted)** | Used only under `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference` for the frieze drift; static band is the default |

### 3D / WebGL

| Repository | Licence | Activity / cost | Stack fit | Tier | Reason |
|---|---|---|---|---|---|
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | MIT | active (r188); minimal tree-shaken WebGL ≈ 125 KB gz, core ≈ 103.7 KB gz (reported); WebGL2 only since r163 | vanilla OK | **B** | Best full option, but no proven need; hero is photo-first by skill; +125 KB gz on a 10 KB JS page |
| [oframe/ogl](https://github.com/oframe/ogl) | Unlicense | low activity (last commit Apr 2025 per subagent); ≈ 29 KB gz (reported) | vanilla | B | Best lightweight WebGL candidate for a future isolated accent; risk of low maintenance |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | MIT | active | React only | Rejected | Project is Astro with no React; migrating is forbidden by the brief |
| [pmndrs/drei](https://github.com/pmndrs/drei) | MIT | active | React only | Rejected | Same as above |
| Babylon.js | Apache-2.0 | active; heavy | vanilla | Rejected | Engine weight far beyond need |
| [google/model-viewer](https://github.com/google/model-viewer) | Apache-2.0 | active; ≈ 290 KB (reported) | web component | Rejected | No glTF models exist and none were made; weight |
| regl | MIT | low activity | vanilla | Rejected | No shader scene justified; maintenance risk |
| metafizzy/zdog | MIT | dormant | pseudo-3D | Rejected | Inactive; depth delivered with CSS 3D + SVG layers |
| WebGPU | platform | not universal | — | Rejected | Not needed for a static content site |

**3D decision:** the existing CSS-3D phone tilt was extended with a *layered SVG depth stage* (rotating whirling-kite rosette that shifts 9/7 px with the pointer). No WebGL runtime was installed. See `docs/design/CREATIVE-DIRECTION.md` §9 for the conditions that would reverse this.

### UI components and registries

| Repository / registry | Licence | Activity | Stack fit | Tier | Reason |
|---|---|---|---|---|---|
| [shadcn/ui](https://github.com/shadcn-ui/ui) | MIT | active | React | Rejected | Stack mismatch |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT (n/v in this pass) | active | React | Rejected | React-only; effects rebuilt natively where wanted |
| Aceternity UI | n/v | active | React | Rejected | React-only |
| [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui) | n/v | active | React + Tailwind | Rejected | Stack mismatch |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | MIT (n/v) | active | React + Tailwind | Rejected / C | Patterns reviewed (text and reveal ideas); no code copied |
| HyperUI | MIT | active | Tailwind v4 only | Rejected | No Tailwind in project |
| Uiverse | n/v (mirror) | GitHub mirror stale (Sep 2024 per subagent) | plain HTML/CSS | C | Reference for micro-interaction ideas only; nothing copied |
| Pines | n/v | active | Alpine + Tailwind | Rejected | Stack mismatch |
| Float UI | non-OSI | stale | Vue/React | Rejected | Licence and stack |
| CSS-only work in this repo | — | — | — | **A (rebuilt)** | Route-step timeline, ornament frieze, nav rule, button icon step, archive edge fade |

### Agent skills, specs and collections

| Repository | Licence | Use | Tier / decision |
|---|---|---|---|
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | Apache-2.0 (code) / CC-BY-4.0 (docs) | Agent Skills spec (`SKILL.md` + YAML frontmatter; donated to Linux Foundation AAIF, Oct 2026 per research) | **A** — the project's `.agents/skills/` already follows it; new skill written to it |
| [ind4x/ai-agent-skills](https://github.com/ind4x/ai-agent-skills) | none stated | — | Rejected — no overarching licence, low adoption |
| [anthropics/skills](https://github.com/anthropics/skills) | ambiguous (per research) | frontend-design skill | Rejected — licence unclear; not copied |
| vercel-labs/agent-skills | MIT (README) | web-design-guidelines | B — reference; own `visual-qa` skill preferred |
| Owl-Listener/designer-skills | MIT | design prompts | B — reference only |
| asispan/design-skills | mixed per skill | — | Rejected — mixed licences |
| pbakaus/impeccable | Apache-2.0 | frontend polish skill | B — reference only |
| bergside/awesome-design-skills | MIT | index | C |
| Project-created: `tabriz-ornament-system` | project-owned | Ornament geometry and usage | **Created** (`.agents/skills/tabriz-ornament-system/`) |

## 3. Selected technologies (final)

| Choice | Why |
|---|---|
| Native CSS transitions/animations + WAAPI-style keyframes | Zero bytes; already the project's motion layer; fully controllable under reduced motion |
| CSS scroll-driven animations behind `@supports` | Optional polish for the girih frieze with static default; no polyfill |
| SVG geometry (rosette, frieze) | Tiny, crisp, themable via `currentColor`, accessible (`aria-hidden`), no requests |
| CSS 3D + layered SVG parallax | Depth tied to the transport subject without a WebGL dependency |
| WOFF2 fonts (fontTools, local one-off) | 5 Vazirmatn faces 600 KB → 246 KB; home fonts 393 KB → 174 KB (measured) |
| Astro + existing TS scripts | No change to stack; 62-page static build preserved |

## 4. Rejected alternatives — summary

- **three.js / OGL / model-viewer**: no proven need; cost outweighs value; would break the project's own 3D rule and the photo-first hero.
- **GSAP, anime.js, Motion, Lenis, Theatre, Rive**: licence/weight/scroll-hijack reasons; no unmet motion need.
- **React registries (shadcn/ui, Magic UI, Aceternity, Canvas UI, Motion Primitives, R3F, Drei)**: stack mismatch; no framework migration.
- **Tailwind/Alpine libraries (HyperUI, Pines)**: stack mismatch.
- **External skill packs**: unclear or mixed licences; the project's own skills are more specific.

## 5. Source notes for Tabriz motifs

- Cromwell, P. R. (2016) — "Whirling Kites" analysis of the Blue Mosque portal (two-level kite geometry, 45°), as reported by the research subagent.
- Nexus Network Journal (2024) — girih plinth study from Tabriz (eight-fold geometry).
- Existing project research (`docs/research/REFERENCE-RESEARCH.md`) — Saat Tower, El Goli, Blue Mosque colours and dates.
- Tabriz Metro has **no official published hex palette**; the site keeps its existing app-derived tokens. The rosette and frieze are original geometry studies, not replicas of a specific tile panel and not a metro logo.
