# Systems, engineered · Kiran T S

A developer portfolio inspired by [craft.wild.as](https://craft.wild.as/) — rebuilt from scratch with a strict **14px square pixel-grid system**, stepped bitmap motion, live thermal Canvas 2D shaders, and a playable Tetris skyline footer. Deployed statically on **Vercel**.

## Stack Change

Replaced React, Framer Motion, Tailwind CSS, and shadcn/ui with a lean static-first stack (removing **294 packages**):

- **Framework**: Astro 7 (`output: "static"`, `ClientRouter`, `@astrojs/sitemap`)
- **Styling**: Pure hand-crafted CSS (`src/styles/craft.css`) anchored to `--cell: 14px`
- **Motion & Graphics**: Modular TypeScript + Canvas 2D (`src/scripts/`) — zero animation library runtime

## Typography

- **Primary Display & Body**: `Host Grotesk Variable` (sharp Swiss neo-grotesque closest to Sneak)
  - Hero `h1`: `clamp(38px, 5.5vw, 84px)`, weight `400`, uppercase, `line-height: 0.92`, tracking `-0.038em`
  - Hero descriptor: uppercase, justified edge-to-edge (`text-align-last: justify`)
  - Body prose: `15–17.5px`, `line-height: 1.62`, left-last-line justified on desktop
- **Monospace Accents**: `IBM Plex Mono` (`400` / `500`) — `10–11px`, uppercase, tracking `0.08–0.14em` for kickers, dates, step badges, pixel tags, and Tetris score

## Animation & Interaction System

- **Stepped Motion Identity**: Discrete `steps(4)`–`steps(6)` CSS transitions and `clip-path: polygon(...)` pixel-notched corners across buttons, tags, arrows, and badges.
- **Hero Entrance**: Masked `overflow: hidden` lines (`heroLine`, `steps(6)`), hairline axis draws (`lineGrowY` / `lineGrowX`), and a 3D stepped `rotateY(360deg)` spin on the pixel `K` mark.
- **Live Canvas 2D Engines (`src/scripts/`)**:
  - `hero-heatmap.ts` — Diagonal thermal pixel wave (`#1C2541` navy → `#3B5BD9` blue → `#F5C518` yellow → `#E0492A` red → `#D8FF00` neon lime) with pointer disturbance + horizontal banner variant for sub-pages
  - `cursor-field.ts` — Fixed dithered thermal blob tracking mouse movement across the `14px` grid
  - `smiley-ripple.ts` — Clickable pixel faces that jump in neon lime/yellow and fire concentric pixel ripple rings across the viewport
  - `flow-canvas.ts` — Interactive `3:1` funnel & pipeline visualizations synced to 4-column hover states
  - `marquee.ts` — Live 5×7 bitmap marquee scrolling above Contact
  - `tetris.ts` — Idle pixel-city skyline that expands into a playable Tetris game (`play` button, keyboard `← → ↑ ↓ Space`, touch pad)
- **Stepped UI Components**: Draggable carousels with `steps(4)` hover curtains, `/work` category filter grid, and case study pages with `01 / 04` Problem/Approach/Solution/Outcome switcher and expandable Dev Log accordion.

## Development

```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # astro check
npm run lint       # eslint .
npm run build      # Build static output to dist/
npm run preview    # Preview production build
```
