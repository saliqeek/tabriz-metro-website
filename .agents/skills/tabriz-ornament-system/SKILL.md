---
name: tabriz-ornament-system
description: Original Tabriz architectural ornament rules (V6) — whirling-kite rosette, eight-pointed star and cross frieze, route-step timeline. Use before adding, changing or reusing any ornament, pattern, divider or step layout.
---

# Tabriz ornament system (V6)

Authored geometry only: every ornament is drawn in code as SVG, uses `currentColor`, is `aria-hidden="true"` and makes no external request. Ornaments are a quiet layer under or beside content — never a replacement for real photographs, never a claim about a built station.

## Components

- `src/components/shared/Ornament.astro` — two variants:
  - `kites`: eight-blade pinwheel of kites in two levels. Derived from the published "Whirling Kites" square geometry of the Blue Mosque portal (see `references/geometry.md`). Used as the hero depth layer and the "how it works" watermark.
  - `band`: repeating eight-pointed star (two squares at 45°) and cross frieze. Used above the footer wordmark and as the guide rule before the sources list. Pass `drift` for a scroll-driven drift where supported.
- `src/components/home/RouteSteps.astro` — the "how it works" steps as stations on one line, not cards.
- Styles live in `src/styles/v6.css` (imported last in `BaseLayout.astro`).

## Rules

- **One rosette per view.** The hero carries it; the how-it-works section carries it once as a low-opacity watermark. Do not add it to every section.
- **Keep ornaments off text.** Watermarks sit in the empty side of a section heading (inline-end), not behind body copy. Check Persian (RTL), English (LTR) and dark theme.
- **Colour via tokens.** `color: var(--line)` with opacity 0.4–0.45 for friezes and 0.16 for watermarks; never hard-code hex in CSS for ornaments. The SVG internals may use the hero turquoise `#7ff3ee` only inside the hero scene.
- **Wording.** Say "geometry study derived from the documented Whirling Kites square", never "replica of the Blue Mosque tilework" or "Tabriz Metro logo". The metro's own logo is in `public/images/brand/` and is not redrawn.
- **Motion is optional.** Rotation 160 s linear, pointer layer shift 9/7 px on hover-capable fine pointers, frieze drift only inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Every animation must have a static final state that is fully visible.
- **Density.** Friezes are 34–40 px tall hairlines; kites never exceed ~240 px as a watermark. If an ornament needs a label to be understood, remove it.
- **No new dependency.** Do not add an SVG animation library for anything this system can do with CSS. See `metro-threejs-scene` for the WebGL rule.

## Accessibility

- Decorative SVGs: `aria-hidden="true"`, `focusable="false"`; wrappers also `aria-hidden="true"`.
- The step numbers in `RouteSteps` are decorative (`aria-hidden`) because the ordered list already carries the sequence for assistive tech.
- Reduced motion turns off rosette rotation, pointer shift, step stagger delay and frieze drift; content stays at opacity 1.

## Verification

After any change, check screenshots at 1440 px in Persian, English and dark theme, plus 390 px and 1920 px; confirm no ornament overlaps body text and the page has no horizontal overflow at 360/390/768/1024/1440/1920.
