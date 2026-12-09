# Innovance 5.0 — Event Brochure

An event site for **Innovance 5.0**, the flagship event of **IoT Lab, KIIT**.

> **9 & 10 January 2027 · KIIT University, Bhubaneswar**

The site introduces the event, the story behind it, the lab that builds it, the
Innovance legacy, the two-day programme, the prize and career outcomes, the track
record and the partnership options. It is frontend-only: there is no registration,
payment or backend integration.

## Sections

- **Hero** — blue poster hero, ticket card, countdown and key facts
- **Credibility** — event and lab numbers at a glance
- **The story** — why Innovance exists: the gap, the lab and the stage
- **IoT Lab** — origins, founders, numbers and 11 technical/non-technical domains
- **Legacy** — Innovance 1.0, 2.0 and 4.0
- **Lineup** — hackathon, Game Dev + speaker, EDM Night, Social Night
- **Programme** — exact Day 1 and Day 2 timings, venues and hackathon rounds
- **What you take home** — ₹30,000 prize, certificates, internships, career
  objectives and the invited guest
- **Track record** — recent events including GreyHat, Encode, Ideathon and E-MUN
- **Partners** — proof points, primary and secondary tiers, benefits and options
- **Contact** — coordinators, email, website and address
- **KIIT page** (`/kiit`) — KIIT and KISS profiles plus Dr. Achyuta Samanta

## Programme

The event dates are confirmed for **9 & 10 January 2027**. The run of show is
provisional and may shift:

- **Day 1:** arrival at 09:00, opening performances at 10:00, hackathon rounds
  11:00–13:00 and 14:30–17:15, then EDM Night at Campus 13 Indoor Stadium.
- **Day 2:** arrival at 09:00, Game Dev + guest speaker from 10:30, lunch and pass
  distribution, Operations & Management, prize distribution, then Social Night at
  Campus 6 Auditorium.
- **Hackathon:** two on-ground rounds at Campus 17 with a lunch break between them.
- **Prize:** ₹30,000 for the winning participant, plus certificates and sponsor
  internship opportunities.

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

The visual language is a blue-first event poster: royal-blue hero, cream paper
spreads, deep-navy chapters, full-bleed colour blocks, halftone textures, oversized
condensed italic type, ticket and sticker motifs, and red/yellow accents. Sections
alternate between navy, cream and yellow so the page reads as a story rather than a
dark information dump. Motion is used for scroll reveals, spotlights, count-ups and
card tilt, and is kept subtle for readability.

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
