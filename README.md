# Jerome Haynes — Portfolio

My personal portfolio: a single page, hand-built with custom motion.

## Features

- **Kinetic heading** — the headline assembles letter-by-letter on load and leans toward the cursor as you move across it.
- **Tabbed work section** — Personal and Shopify projects open as expandable rows, and front-end challenges sit in a compact grid. Each tab has its own link, such as `/?tab=shopify#work`.
- **Custom cursor** — a spring-following dot that darkens over links and grows into a "View" label over closed project rows.
- **Magnetic footer links** — pull toward the cursor, with an ink-fill sweep and a roll-up label swap on hover.
- **Cursor-trailing work previews** — hovering a closed project row reveals a screenshot that drifts after the pointer with inertia.
- **Smooth scroll** — eased, weighted scrolling via Lenis.
- **Accessible & adaptive** — full `prefers-reduced-motion` support, visible keyboard focus states, and touch-aware behavior: pointer effects and smooth scroll are desktop-only, while entrance animations run everywhere.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (formerly Framer Motion)
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scroll
- Deployed on [Netlify](https://netlify.com)

## Getting started

```bash
git clone https://github.com/dev-rome/Dev-Rome-Portfolio.git
cd Dev-Rome-Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx             # fonts, metadata, cursor and smooth scroll
  page.tsx               # page composition and structured data
  globals.css            # design tokens, base styles, motion fallbacks
  opengraph-image.tsx    # preview image for shared links
  not-found.tsx          # 404 page
  robots.ts, sitemap.ts  # search engine files
assets/
  fonts/                 # font files used by the preview image
components/
  Hero.tsx, Experience.tsx, Footer.tsx
  KineticHeading.tsx     # letter-by-letter headline
  Reveal.tsx             # fade-in as content enters the screen
  Cursor.tsx             # custom cursor
  MagneticLink.tsx       # footer link effect
  SmoothScroll.tsx       # Lenis, desktop only
  work/                  # tabs, project rows, grid and hover preview
data/
  site.ts                # name, role, status and contact links
  experience.ts          # past roles
  work.ts                # tabs and projects
hooks/
  useHoverEffects.ts     # true with a mouse and without reduced motion
  useLetterLean.ts       # headline letters that lean to the cursor
lib/
  motion.ts              # shared easing
  siteUrl.ts             # live address
public/
  images/                # project screenshots
```

## Adding a project

1. Save a 1440 × 900 screenshot as `public/images/<slug>.jpg`, ideally under 400 KB.
2. Add an entry to the right tab in `data/work.ts`. Describe the screenshot in `alt`, and include only the links that exist.

Row numbers and tab counts update on their own.

## Site address

Shared links and search files need the live address. Netlify provides it through the `URL` variable, which follows the primary domain in the site's settings. Elsewhere, set `URL` before building.

## Accessibility & motion

Every animation respects `prefers-reduced-motion`: smooth scroll, the custom cursor and hover previews are turned off, and everything else changes instantly. On touch devices, pointer-driven effects are skipped in favor of native scrolling and tappable rows. The tabs and rows work fully by keyboard, and every project stays readable without JavaScript.

## License

© 2026 Jerome Haynes. All rights reserved.
