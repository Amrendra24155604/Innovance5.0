# Agent guide — Innovance 5.0

Project-specific context for AI agents and contributors. Read this before changing
the site. It complements the Next.js rules in `AGENTS.md`.

## What this project is

A frontend-only **event brochure** for **Innovance 5.0**, the flagship event of
**IoT Lab, KIIT**.

- Event: **9 & 10 January 2027**
- Venue: **KIIT University, Bhubaneswar**
- Audience: students, partners and campus stakeholders
- There is no backend, authentication, payment flow or registration form

The home page tells the story in this order: hero/dossier → about Innovance →
credibility → IoT Lab → Innovance legacy → Innovance 5.0 → two-day programme →
track record → why partner → packages → contact. KIIT and KISS profiles and the
founder story live on a separate `/kiit` page.

### Programme

- Dates are confirmed: **9 & 10 January 2027**.
- Day 1: opening performances, hackathon, DJ night.
- Hackathon: two on-ground rounds with a 30-minute break, plus an online third round.
- Day 2: Game Dev event / guest speaker in the first half, comedian in the second.
- The run of show is provisional; keep the “timings may change” note visible when
  editing.

## Stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16.5 (App Router)                   |
| UI runtime | React 19.3                                  |
| Styling    | Tailwind CSS 4.3 + HeroUI 3.2               |
| Motion     | Motion 15 (`motion/react`)                  |
| Icons      | lucide-react                                |
| Language   | TypeScript                                  |

This Next.js version may differ from older training data. Before using an
unfamiliar API, check the bundled docs in `node_modules/next/dist/docs/`.

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run lint       # eslint
npx tsc --noEmit   # type check
npm run build      # production build (use sparingly)
npm start          # serve a production build
```

## Project layout

```text
app/
  layout.tsx        metadata, fonts, theme shell
  page.tsx          home page section composition
  kiit/page.tsx     KIIT & KISS page
  loading.tsx       branded loading screen
  globals.css       Tailwind theme, textures, animations, utilities
  icon.svg          favicon
components/
  site/             page sections (hero, programme, packages, contact, …)
  ui/               reusable primitives (reveal, spotlight, tilt-card, count-up, …)
lib/
  site.ts           single source of truth for all copy and data
  utils.ts          cn() helper
```

## Content editing

`lib/site.ts` is the source of truth. Almost every visible string, number, price,
contact and link lives there. Edit it instead of hard-coding copy in components.

Key exports: `site`, `navLinks`, `ticker`, `credibility`, `kiit`, `kiss`,
`founder`, `lab`, `editions`, `legacyCallout`, `pillars`, `eventFacts`,
`programmeDays`, `hackathonRounds`, `programmeNote`, `recentEvents`, `labNumbers`,
`sponsorReasons`, `sponsorProof`, `primaryTiers`, `primaryBenefits`,
`secondaryTiers`, `secondaryBenefits`, `otherOptions`, `contacts`.

When adding a section:

1. Add data/types to `lib/site.ts`.
2. Create `components/site/<name>.tsx` and export a named component.
3. Import it in `app/page.tsx` in narrative order.
4. If it needs a nav item, add it to `navLinks` and give the section a matching `id`.
5. Run `npx tsc --noEmit` and `npm run lint`.

## Design system

- Palette: carbon `#05070d`, panel `#0b101a`, red `#e10600`, blue `#1e5bff`,
  yellow `#ffd400`, off-white `#f3f5fa`.
- Tailwind tokens: `bg-carbon`, `bg-panel`, `text-wec-red`, `text-wec-blue`,
  `text-wec-yellow`, `border-white/10`, etc.
- Fonts: Barlow Condensed (`font-display`, heavy italic uppercase), Space Grotesk
  (`font-sans`, body), JetBrains Mono (`font-mono`, labels and metadata).
- Visual language: sharp corners, hairline borders, grid/noise textures, oversized
  condensed type, numbered section kickers, red/blue/yellow accents.
- Motion: scroll reveals via `Reveal`, spotlights via `Spotlight`, 3D tilt via
  `TiltCard`, animated numbers via `CountUp`. Keep animation subtle and respect
  `prefers-reduced-motion`.
- Section pattern: `<section id="…" className="relative overflow-hidden border-b border-white/10 bg-carbon|bg-panel py-20 sm:py-28">`
  with an absolutely positioned texture/spotlight layer and a `relative` content
  wrapper. Use `SectionHeading` for numbered headings.

## Coding conventions

- Server Components by default. Add `"use client"` only when state, effects or
  browser APIs are required (nav, countdown, count-up, tilt).
- Use the `@/` path alias for imports.
- Prefer existing UI primitives over new one-off implementations.
- Keep components responsive from 320 px up; test at 390 px and 1440 px.
- Interactive elements need at least a 44 px touch target where practical.
- Use semantic anchors and real `tel:` / `mailto:` links.
- Avoid adding dependencies unless clearly necessary.

## Verification

Before committing:

```bash
npx tsc --noEmit
npm run lint
```

Then load the page and check:

- No horizontal overflow at 320, 390 and 1440 px.
- Mobile menu opens, closes on Escape and closes when a link is chosen.
- Every in-page `#anchor` resolves to an element.
- No browser console errors.
- Dates, prices, contacts and sponsor tier names are consistent with `lib/site.ts`.

Screenshot helpers used during development live in `/tmp/opencode` and are not
part of the repository.

## Deployment

The site is static-friendly and has no server dependencies. It can be deployed to
any platform that supports Next.js. Contact details and sponsor data are public —
do not add secrets to the repository.
