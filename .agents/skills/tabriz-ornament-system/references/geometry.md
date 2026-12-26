# Ornament geometry — sources and original construction

## What the published research supports

| Motif | Evidence | What we use |
|---|---|---|
| "Whirling Kites" square, Blue Mosque (Goy Masjid) portal, Tabriz | Cromwell, P. R. (2016), analysis of the Blue Mosque portal pattern: kites with 45° geometry, two-level whirling arrangement (scanned references in `docs/research/REFERENCE-RESEARCH.md`) | The idea of two levels of kite blades rotated around a common centre, 8-fold |
| Girih plinth / 8-point geometry | Nexus Network Journal (2024) study of a Tabriz girih plinth; eight-pointed star and cross as a standard Tabriz tile module | The frieze module: eight-pointed star = two squares at 45°, plus a Greek cross between stars |
| Saat Tower (1935–39, ~30.4–30.5 m, four clock faces) | Existing project research (see `docs/research/REFERENCE-RESEARCH.md`) | The four-fold clock ring already present in `Logo.astro`; not duplicated in V6 |
| El Goli octagonal pavilion (rebuilt 1967–68) | Existing project research | Not used in V6 |
| Colours | Cobalt, turquoise, white, gold in tilework; no official hex palette exists for the motifs or for Tabriz Metro | Site tokens only: petrol/teal, ivory, amber. No new palette |

No tile panel was traced, scanned or copied. No claim is made that the built Tabriz Metro stations use this tilework.

## Kite blade

Local coordinates, rosette centre at (100, 100), blade pointing up:

```
M100 100 L76 52 L100 22 L124 52 Z
```

- Apex at the centre (100, 100); shoulders at (76, 52) and (124, 52); outer tip at (100, 22).
- Equal adjacent pairs: apex–shoulder √(24² + 48²) ≈ 53.7, shoulder–tip √(24² + 30²) ≈ 38.4. A symmetric kite.
- Eight outer blades rotated by 45° around (100, 100); even blades get a 0.08 fill, odd blades are stroke-only.
- Second level: the same blade scaled to ~0.55, rotated by 22.5°, stroke only.
- Outer ring r = 93 with eight dots at the blade axes; inner dashed ring r = 62.

## Frieze module

Pattern tile 80 × 32 units, repeated along x:

- Star at (24, 16): square 20 × 20 centred there plus the same square rotated 45° around (24, 16); centre dot r = 2.2.
- Cross centred at (64, 16): `M0 8h8V0h8v8h8v8h-8v8H8v-8H0z` translated to (52, 4) — 24 × 24 cross.
- Stroke width 0.9; spacing between star extent and cross is equal on both sides, so the band is seamless.

## Do not

- Do not place the rosette over a real photograph without the hero's frost veil behind it.
- Do not animate the geometry morphing, flashing or spinning fast; rotation is 160 s linear.
- Do not rename these motifs as official Tabriz Metro or Blue Mosque assets.
