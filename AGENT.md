# AGENT.md — Portfolio Build Rules

## Tech Stack
- React (Vite), Tailwind CSS v4 (`@tailwindcss/vite` + `@import "tailwindcss";` in `src/index.css`)
- GSAP + ScrollTrigger, Lenis (`lenis`), Lucide React (`lucide-react`)
- Pure HTML5 `<canvas>` 2D API for Hero particles, Breakout game, and Contact smoke (NO Three.js / WebGL).

## Visual Design System (Match Reference Strictly)
- Primary Background: `#050505` (pitch black)
- Elevated Surface / Cards: `#0f0f0f` with `1px solid #1f1f1f` borders
- Active Accordion Surface: `#d2cabf` (warm muted stone) with `#0a0a0a` dark text
- Metallic Display Text: Vertical silver-to-slate gradient (`linear-gradient(180deg, #ffffff 0%, #c8cfd8 55%, #5b6472 100%)`)
- Typography:
  - Display / Headings: `'Syne'` or `'Plus Jakarta Sans'` (800 weight, tight tracking, uppercase for giant titles)
  - Accent Italic Words: `'Instrument Serif'` (italic, regular weight — e.g. "Engineer", "work", "flow")
  - Mono / Labels / Indices: `'JetBrains Mono'` (uppercase, wide tracking)

## Guardrails
- Keep all personal copy, links, tech stack, and project entries inside `src/data/portfolioData.js`.
- Never modify a completed section file unless explicitly asked in the current prompt.
- Zero horizontal overflow (`overflow-x: hidden` on root wrapper, never on `body` if it breaks sticky elements).
- All animations must respect `prefers-reduced-motion` and clean up GSAP/Lenis/RAF loops on unmount.