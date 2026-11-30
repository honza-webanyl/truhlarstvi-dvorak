# DESIGN.md — Truhlářství Dvořák

## Brand & Art Direction

Režim A portfolio koncept. **Český Clean Studio** — světlé plochy, 1px ohraničení, ostré fotky poctivé práce, lidská čeština. Brno, zakázkové truhlářství. Bez AI šablon, bez mlhy, bez SaaS gradientů.

## Color Tokens

```yaml
colors:
  primary: "#111111"
  background: "#FAFAFA"
  surface: "#FFFFFF"
  text: "#111111"
  muted: "#5C5C5C"
  accent: "#C8102E"
  border: "#E8E8E8"
```

| Token | HEX | Role |
| --- | --- | --- |
| `--bg` | `#FAFAFA` | plátno |
| `--surface` | `#FFFFFF` | karty a panely |
| `--ink` | `#111111` | text + primární CTA |
| `--muted` | `#5C5C5C` | sekundární text |
| `--accent` | `#C8102E` | zvýraznění a aktivní stavy |
| `--border` | `#E8E8E8` | 1px linky |

## Typography

```yaml
typography:
  display:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter"
    fontSize: 16px
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono"
```

- Display: **Plus Jakarta Sans** — tracking ≈ −0.03em, silná hierarchie
- Body: **Inter** 16px / ~1.6
- Čísla a ceny: **JetBrains Mono** + `tabular-nums`
- Radius: karty 0px, tlačítka 0px

## Spacing & Layout

```yaml
spacing:
  section: "clamp(4rem, 9vw, 7rem)"
  wrap: "1140px"
rounded:
  card: "0px"
  button: "0px"
```

## Component Map

1. Navigace — 3 kotvy (`#realizace`, `#cenik`, `#kontakt`) + CTA
2. Hero — h1, hodnocení, CTA dvojice, fotka 16/10
3. 01 Realizace — 01–04 s náhledy a štítky
4. 02 Ceník & postup — řádkový ceník, kroky, recenze
5. FAQ — nativní `<details>` akordeon
6. 03 Kontakt — kontakty + 4políčkový formulář
7. Mode A footer + skleněný odznak Webanyl

## Motion

- Clip-path hero reveal 850ms `cubic-bezier(0.16, 1, 0.36, 1)`
- Genie scroll na kartách showroomu/ceníku
- Vše jen při `prefers-reduced-motion: no-preference`
