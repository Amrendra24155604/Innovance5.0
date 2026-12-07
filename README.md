# Innovance 5.0 — Event Brochure

An event site for **Innovance 5.0**, the flagship event of **IoT Lab, KIIT**.

> **9 & 10 January 2027 · KIIT University, Bhubaneswar**

The site introduces the event, the institutions behind it, the people and the lab,
the Innovance legacy, the two-day programme, the track record and the partnership
options. It is frontend-only: there is no registration, payment or backend
integration.

## Sections

- **Hero** — event dossier, event countdown and key facts
- **About Innovance** — what the event is, key facts and audience
- **Credibility** — headline numbers across KIIT, KISS and IoT Lab
- **IoT Lab** — the team, its numbers and 11 technical/non-technical domains
- **Legacy** — Innovance 1.0, 2.0 and 4.0
- **Innovance 5.0** — the four headline acts and event facts
- **Programme** — Day 1 hackathon and DJ night; Day 2 Game Dev/guest speaker and comedy
- **Track record** — recent events including GreyHat, Encode, Ideathon and E-MUN
- **Why partner** — five reasons to partner, with proof points
- **Packages** — primary and secondary partnership tiers, benefits and other options
- **Contact** — seven team contacts, email, website and address
- **KIIT page** (`/kiit`) — KIIT and KISS profiles plus Dr. Achyuta Samanta

## Programme

The event dates are confirmed for **9 & 10 January 2027**. The run of show is
provisional and may shift:

- **Day 1:** opening performances from 11:00, hackathon from 12:00 with a 30-minute
  break at 14:00, then a DJ night.
- **Hackathon:** two on-ground rounds plus an online final round.
- **Day 2:** Game Dev event / guest speaker in the first half, comedian in the second.

Edit the schedule in `lib/site.ts` (`programmeDays`, `hackathonRounds`) and the
section component in `components/site/programme.tsx`.

## Tech stack

- [Next.js 16.5](https://nextjs.org/) — App Router
- [React 19.3](https://react.dev/)
- [Tailwind CSS 4.3](https://tailwindcss.com/)
- [HeroUI 3.2](https://www.heroui.com/)
- [Motion 15](https://motion.dev/)
- [lucide-react](https://lucide.dev/) icons
- TypeScript

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start the development server |
| `npm run build`   | Create a production build |
| `npm start`       | Serve the production build |
| `npm run lint`    | Run ESLint               |
| `npx tsc --noEmit`| Type-check the project   |

## Editing content

All copy, statistics, tier pricing and contact details live in
[`lib/site.ts`](lib/site.ts). Update that file rather than editing strings inside
components. Each section reads its data from there.

To change the visual system, start with the `@theme` block and component utilities
in [`app/globals.css`](app/globals.css). Section order is defined in
[`app/page.tsx`](app/page.tsx).

## Project structure

```text
app/
  layout.tsx        Metadata, fonts and theme shell
  page.tsx          Home page composition
  kiit/page.tsx     KIIT & KISS page
  loading.tsx       Branded loading screen
  globals.css       Theme tokens, textures and animations
components/
  site/             Page sections
  ui/               Reveal, Spotlight, TiltCard, CountUp, Marquee, …
lib/
  site.ts           Content and data model
  utils.ts          Class-name helper
```

## Design notes

The visual language is a dark editorial dossier: carbon backgrounds, hairline
borders, condensed italic display type, monospaced metadata and red/blue/yellow
accents. Motion is used for scroll reveals, spotlights, count-ups and card tilt,
and is kept subtle for readability.

The layout is responsive from 320 px upward and tested at 390 px and 1440 px.

## Contributing

See [`agent.md`](agent.md) for project conventions, the content model and the
verification checklist. Before committing, run:

```bash
npx tsc --noEmit
npm run lint
```

## Contact

- **Email:** [iot.lab@kiit.ac.in](mailto:iot.lab@kiit.ac.in)
- **Website:** [IoTkiit.in](https://www.iotkiit.in)
- **Instagram:** [@iotlabkiit](https://www.instagram.com/iotlabkiit)
- **Address:** IoT Lab, School of Computer Engineering, KIIT University,
  Bhubaneswar, Odisha

---

Built for **IoT Lab, KIIT** · Innovance 5.0
