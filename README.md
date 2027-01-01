# Kiran T S — Portfolio v6

A modern, static-first developer portfolio built with **Astro 7**, **React 19**, **Tailwind CSS 4**, and **Framer Motion**, deployed on **Vercel**.

## Features

- **Dark & Light Theme**: Editorial warm paper light mode and warm obsidian dark mode with a zero-flash inline initializer persisted across View Transitions.
- **Editorial Typography**: `Newsreader Variable` (optical-size serif with true italics) for display headings, `Inter Variable` for UI and body prose, and `IBM Plex Mono` sparingly for dates, metrics, and iteration labels.
- **Portfolio & Case Studies**: Uncropped square project plates, category filtering on `/work`, full `Problem / Approach / Solution / Outcome` breakdowns, and chronological engineering dev logs where available.
- **Experience & Resume**: Timeline sourced from `public/resume/Kiran_TS_2026.pdf` with direct PDF download links across the navigation, hero, experience, and contact sections.
- **Vercel-Ready SEO & Performance**: Static Astro output, `@astrojs/sitemap`, canonical & Open Graph meta tags, `robots.txt`, `site.webmanifest`, custom `404.astro`, and `vercel.json` security/cache headers.

## Stack

- **Framework**: Astro 7 (`ClientRouter`, viewport prefetching, static generation)
- **UI & Motion**: React 19, Tailwind CSS 4, Framer Motion 15, Tabler Icons (tree-shaken)
- **Tooling**: TypeScript 6, ESLint 10, Prettier 3

## Structure

```text
public/
├── imgs/projects/     # Square editorial project mockups
├── resume/            # Kiran_TS_2026.pdf
├── robots.txt
└── site.webmanifest
src/
├── components/
│   ├── projects/      # ProjectCard, ProjectsSection, AllProjects, ProjectHero, CaseStudy, DevLog
│   ├── sections/      # HeroSection, Experience, Skills, About, Contact
│   └── ui/            # Navbar, ThemeToggle, Button
├── layouts/           # Root SEO + View Transitions + theme shell
├── lib/               # Typed site config, resume data, and projects
├── pages/             # /, /work, /projects/[id], /404
└── styles/            # Tailwind v4 design tokens (light & dark)
```

## Development

```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # Run Astro & TypeScript checks
npm run lint       # Run ESLint
npm run build      # Build static output to dist/
npm run preview    # Preview production build locally
```

## Deployment (Vercel)

Configured for zero-config static deployment on Vercel (`output: "static"` in `astro.config.mjs`) with `vercel.json` handling `cleanUrls`, security headers, and long-lived asset caching.
