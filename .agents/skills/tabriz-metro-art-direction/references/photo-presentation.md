# Reference — photo presentation rules

## Hero

- Full-bleed photograph (`hero__bg`), `object-position: 38% 58%` desktop / `44% 50%` mobile to keep the train and platform lights.
- Scrims: directional gradient toward the copy side (`rgba(5,20,28,.96→.42)`), bottom gradient to petrol; photo grade `saturate(.86) contrast(1.06) brightness(.74)`.
- On ≤1079 px: copy stacks above the visual; scrim switches to a vertical wash.
- Credit line below the hero inner: photographer, date, licence, archive note. LTR-isolated.
- Phone keeps the V2 frame/tilt; live chip stays one only; route overlay is decorative `aria-hidden`.

## Content photos

- `Photo.astro`: `<figure class="photo">`, radius 18 px, `--photo-ratio` reserved from the real source size, lazy by default.
- Captions: visible under the photo, date pill (`photo-essay__date`) + plain description + `AmirAK · CC BY-SA 4.0 · Wikimedia Commons` (LTR-isolated).
- No `reveal` on photo elements: content photos are always visible. Reveal only text (heading, footnote).
- Hover zoom max `scale(1.025)`, off under reduced motion. No parallax, Ken Burns, carousel.
- CSS-only grade: `saturate(.94) contrast(1.03)`.

## City band

- Dark petrol ground; Saat Tower 4:3 large, Blue Mosque 3:4 with an arched radius (`999px 999px 22px 22px`), copy below on narrow widths.
- Captions muted, small, LTR-isolated for the credit portion.

## Page heads

- `photo` prop on `PageHead`: full-bleed `<picture>`, dark directional scrim + bottom lift, title on top, `page-head__credit` line below the head in its own `z-index: 2` layer.
- `page-head--photo` sets light text and a dark background regardless of theme.

## Checks before shipping a photo layout

- 360 px: caption wraps without pushing width; credit strings do not overflow.
- The subject is still recognisable after crop.
- Text over the photo always has a scrim.
- Both `fa` and `en` alt text exist in the manifest and in the component.
