# V9 — Accessibility Report

Target: WCAG 2.2 AA where applicable. This is an implementation report, **not a certification**. No axe-core scan or screen-reader session was run in this pass.

## Implemented

- **Language and direction:** `html lang="fa-IR" dir="rtl"` and `lang="en" dir="ltr"`; V9 layouts use logical properties.
- **Headings:** one `h1` per page; home order is hero → section `h2` → tour step `h3`. Tour, proof, city, trust, steps, final and credits all have labelled sections via `aria-labelledby`.
- **Keyboard:**
  - skip link is the first focusable element (existing test);
  - mobile menu keeps focus inside and closes on Escape (existing test, 14 Tab presses);
  - tour dots are real buttons with `aria-current="step"` and 24×24px targets;
  - showcase controls are buttons with `aria-pressed`; screen rail buttons update `aria-pressed`;
  - lightbox is a native `<dialog>` with close button, prev/next, ArrowLeft/ArrowRight, Escape and focus return (tested);
  - 3D scene has accessible marker buttons and static list fallback.
- **Images:** all real screenshots have descriptive alt text; photos have alt text; decorative hero geometry, glows, patterns and routes are hidden where duplicated. The hero route SVG has `role="img"` and an accessible label.
- **Live regions:** next-train card, 3D route result and selected station use polite live regions; errors use `role="alert"`.
- **Reduced motion:** global rule disables transition/animation duration; hero scroll/pointer depth is skipped; SVG route animation is paused; reveal content is visible (existing test checks no hidden `.reveal` items).
- **Contrast:** key light-theme text pairs calculated after token adjustment:
  - `#0d1a23` on `#f3eee4` — very high;
  - muted `#5c676c` on stone — 5.0:1;
  - teal `#086b70` on stone — 5.4:1; on `#e9e1d3` — 4.8:1;
  - copper `#9a512c` on stone — about 5.5:1;
  - hero secondary `#b9c9ca` on `#0b2b35` — 8.7:1; hero note 8.0:1;
  - final notes on dark — 6.7–7.8:1.
  - Decorative low-contrast wordmark is `aria-hidden`.
- **Focus:** visible `:focus-visible` outlines on V9 buttons/dots/phone zoom; existing global focus ring remains.

## Tests covering accessibility behaviour

- keyboard focus reaches skip link;
- mobile menu Escape + focus trap;
- gallery lightbox open + keyboard close;
- FAQ accordion open/close;
- reduced motion keeps content visible;
- theme toggle state (`aria-pressed`);
- form labels in timetable, planner and search demos (existing markup).

Full e2e result: **78/78 passed**; unit tests **28/28 passed**.

## Not verified / open items

- Automated axe or Lighthouse accessibility score was not run.
- No NVDA/VoiceOver/TalkBack screen-reader session.
- 200% zoom / 400% reflow text-spacing checks were not run.
- Colour contrast was checked on key V9 pairs, not every legacy page component.
- The dark/light toggle and language switch remain icon/short-text controls with aria-labels inherited from V8.
- Third-party embedded content is absent, so no third-party a11y review was needed.
