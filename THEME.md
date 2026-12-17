# HackTU Theme

Retro "arcade pixel" aesthetic: warm paper background, ink-black outlines, flat pastel
tiles, hard offset shadows, pixel-art scenery. Two typefaces, no border-radii on cards,
bold display headings.

## Colors (`app/globals.css` `:root`)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#211811` | borders, text, shadows (the "black") |
| `--paper` | `#f8edda` | page background |
| `--cream` / `--offwhite` | `#fff5e4` / `#f2f0ef` | card / secondary backgrounds |
| `--orange` | `#ff8c29` | primary accent (`--main`), buttons |
| `--tile-red/pink/gold/green/blue/purple` | `#fa6a3d` `#ed78b5` `#f3cb62` `#77ac54` `#7f9ae1` `#a685ce` | rotating card-header & tile colors |
| `--sky` | `#9bd8e6` | travel header |

Section backgrounds are flat pastels with 3px ink `border-block`:
tracks `#d3b8e8`, FAQs `#c5eaf2`, venue `#d5eab1`.

## Fonts

- Display (headings, buttons, numbers): `Nippo-Variable` (`--display-font`), weight 700,
  tight negative letter-spacing (`-.02em` to `-.065em`).
- Body/copy: `CabinetGrotesk-Variable` (`--copy-font`), weight 500, line-height ~1.55.
- Tiny icon glyphs inside buttons fall back to `system-ui` 800.

## Core primitives (globals.css)

- `.page-width` — `min(1170px, 100% - 2*clamp(1.25rem,5vw,5rem))`, centered.
- `.site-section` — `padding-block: clamp(3.25rem, 6.2vw, 6rem)`.
- `.section-title` — Nippo 700, `clamp(2.65rem, 5.4vw, 5rem)`, ink color.
- `.arcade-button` (+ `--small`) — orange bg, 2px ink border, `4px 4px` ink shadow,
  Nippo 700; hover translates +2px and shrinks shadow.
- Hard shadows everywhere: `box-shadow: 4px 4px 0 var(--ink)`; shadow-color utilities
  `.redshadow` … `.purpleshadow` for Tailwind components (see Timeline).

## Card recipe (sponsor-card, track-card)

```
border: 2px solid var(--ink);
background: var(--cream);
box-shadow: 4px 4px var(--ink);
```

Header bar: `padding .7rem 1rem`, `border-bottom: 2px solid var(--ink)`,
Nippo 700, background mapped per sponsor title in `components/Sponsor.tsx`
(`SPONSOR_COLORS`), defaulting to `--tile-gold`. Body copy: Cabinet, ~1.02rem.

## Pixel scenery (decor, `aria-hidden`)

`.scene-tile` (dotted/striped/checked pastel squares, ink border, double shadow),
`.tile-path` (rotated -49° rows of tiles), `.pixel-cloud`, `.pixel-spark`,
`.pixel-hill`, `.scene-terrain` — all pure CSS clip-paths/gradients, no images.

## Layout & responsive

- Sections: `<section id aria-labelledby>` → `.page-width .site-section` → custom
  layout class (`.tracks-layout`, `.faq-layout` grid/flex).
- Grids collapse at ~760px (2-col→1-col), header wraps; JS width cutoffs via
  `useWidthCutoff(700|484)` hook in Tailwind-based components.
- `scroll-margin-top: 7rem` on `[id]` for the sticky header; smooth scroll unless
  `prefers-reduced-motion`.
- Focus: `:focus-visible { outline: 3px solid var(--ring) }`, offset -5px inside cards.

## Two styling systems

1. Hand-written CSS classes above (Hero, Tracks, Sponsor, FAQs, Footer, Venue).
2. Tailwind v4 + shadcn `components/ui/*` + `cn()` (Timeline, Navbar mobile, dialogs).
   Map theme tokens through `@theme inline` (`bg-main`, `text-foreground`, …).

New sections should prefer system 1: pastel/ink section wrapper, `.page-width`,
`.section-title`, card recipe with a rotating tile-color header.