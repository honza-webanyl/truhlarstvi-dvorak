# DESIGN.md — Truhlářství Dvořák

## Brand & Art Direction

Režim A portfolio koncept. Temný cinematic showroom (`#0B0D10`) s procedurální atmosférou Typ A (mlha / světelný orb / jemné paprsky). Ostré rohy `0px`, CTA v `#3B82F6`. Inter + Bricolage Grotesque. Žádné Three.js — živý 60fps HTML5 canvas.

## Color Tokens

| Token | HEX | Role |
| --- | --- | --- |
| `--bg` | `#0B0D10` | plátno |
| `--surface` | `#14141A` | karty |
| `--ink` | `#F3F5F8` | text |
| `--muted` | `#A1A1AA` | tlumený text |
| `--accent` | `#3B82F6` | CTA |
| `--border` | `#27272A` | 1px linky |

## Typography

- Display / UI: **Inter** (400–700), H1/H2 tracking `-0.02em`, weight 600, lh 1.15
- Accent display: **Bricolage Grotesque** (kurzívní klíčová slova)
- Body: Inter 16px / 24px

## Radius

Karty `0px`, tlačítka `0px` (ostře).

## Layout Map

1. Sticky nav (`scroll-mt-28` kotvy)
2. Hero — canvas orb + blur-in + clip-path reveal
3. Služby
4. Ceník
5. Realizace (galerie + `<dialog>` lightbox)
6. Postup 01–04
7. Reference
8. FAQ (`<details>`)
9. Kontakt + Mode A footer + floating badge

## Motion

Hero blur→sharp 950ms; clip-path inset reveal 850ms; canvas float 6–8s; scroll reveal IO 0.12; genie skew on gallery; pause control for ambient loop; `prefers-reduced-motion: no-preference` gate.
