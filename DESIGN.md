# DESIGN.md — Truhlářství Dvořák

## Brand & Art Direction

Režim A portfolio koncept. **Světlý architektonický showroom** — teplý alabastr, tenké linky, žádné canvas efekty ani tmavá mlha. Poctivé řemeslo, Brno-jih. Fotografie nábytku vedou; UI ustupuje.

## Color Tokens

| Token | HEX | Role |
| --- | --- | --- |
| `--bg` | `#F7F5F0` | plátno (alabastr) |
| `--surface` | `#EFECE4` | karty / plochy |
| `--ink` | `#141413` | text + primární CTA |
| `--muted` | `#5C5852` | sekundární text |
| `--accent` | `#9A5D2A` | pálený dub (jemný akcent) |
| `--border` | `#DCD7CA` | 1px architektonické linky |

## Typography

- UI / nadpisy: **Plus Jakarta Sans** (400–700)
- Accent kurzíva: **Instrument Serif** (1–2 klíčová slova v H1)
- Body: 16px / 24px, `max-w-prose` na delším textu

## Radius & Surfaces

Hero foto `rounded-xl`. Karty a seznamy oddělené `1px solid var(--border)` — žádné těžké stíny ani barevné gradienty.

## Layout Map

1. Sticky nav — wordmark, kotvy, tel CTA
2. Hero — 2 sloupce (copy + ostrá foto kuchyně)
3. 01 / Služby a ceník — interaktivní seznam s linkami
4. 02 / Realizace — mřížka 4 fotek + `<dialog>` lightbox
5. 03 / Postup 01–04
6. 04 / Kontakt + formulář
7. Mode A footer + floating badge

## Motion

Jemné hover (`-translate-y-0.5`, `active:scale-[0.98]`), foto zoom 1.03 v rámu, hero vstup. Vše v `@media (prefers-reduced-motion: no-preference)`.
