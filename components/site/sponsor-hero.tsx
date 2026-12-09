"use client";

import { ArrowDown, ArrowUpRight, CalendarDays, MapPin, ScanLine, Ticket } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { eventFacts, pillars, site } from "@/lib/site";
import { Marquee } from "@/components/ui/marquee";

const heroFacts = [
  { label: "Dates", value: "9—10 Jan 2027", icon: CalendarDays },
  { label: "Venue", value: "KIIT University", icon: MapPin },
  { label: "Passes", value: "₹259", icon: Ticket },
];

export function SponsorHero() {
  const reduce = useReducedMotion();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-royal text-white"
    >
      <div className="absolute inset-0 -z-30 bg-[linear-gradient(140deg,#2f63ff_0%,#1c50e6_45%,#0b2f9e_100%)]" />
      <div className="absolute inset-0 -z-20 bg-halftone opacity-25" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-40 bg-[linear-gradient(180deg,transparent,rgba(6,20,47,0.35))]" />
      <div className="pointer-events-none absolute -left-24 top-16 -z-10 h-72 w-72 rounded-full bg-wec-yellow/25 blur-[90px]" />
      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-wec-red/25 blur-[110px]" />

      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 top-16 -z-10 hidden select-none font-display text-[30rem] font-black italic leading-none text-white/10 lg:block"
      >
        05
      </span>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-20 lg:pt-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 bg-wec-yellow px-2.5 py-1 text-navy">
              <span className="h-1.5 w-1.5 rounded-full bg-wec-red" />
              {site.kicker}
            </span>
            <span className="text-white/70">Edition 05 · {site.brochure}</span>
          </div>

          <h1 className="mt-7 font-display font-black uppercase italic leading-[0.78] tracking-[-0.03em]">
            <span className="block text-[clamp(3.8rem,10.5vw,9rem)] text-white">
              Innovance
            </span>
            <span className="mt-1 flex items-end gap-4 sm:gap-6">
              <span className="relative block text-[clamp(5rem,12vw,10.5rem)] text-wec-red drop-shadow-[0_10px_30px_rgba(6,20,47,0.35)]">
                5.0
                <span className="absolute -right-2 bottom-3 h-3 w-16 -skew-x-[30deg] bg-wec-yellow sm:w-24" />
              </span>
              <span className="mb-3 hidden max-w-44 border-l-2 border-wec-yellow/80 pl-3 font-mono text-[10px] font-bold not-italic uppercase leading-relaxed tracking-[0.16em] text-white/80 md:block">
                Fifth edition
                <br />
                9—10 Jan 2027
              </span>
            </span>
          </h1>

          <p className="mt-6 font-display text-3xl font-bold uppercase italic leading-none text-wec-yellow sm:text-4xl">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Two days of building, shipping and showing up. A hackathon by day, EDM by night —
            and 900+ students who came to make something real.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollTo("programme")}
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-wec-yellow px-6 font-display text-lg font-bold uppercase italic tracking-wide text-navy transition-colors hover:bg-white"
            >
              See the programme
              <ArrowDown size={17} strokeWidth={2.8} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("event")}
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/40 px-6 font-display text-lg font-bold uppercase italic tracking-wide text-white transition-colors hover:border-wec-yellow hover:text-wec-yellow"
            >
              Explore the lineup
              <ArrowUpRight size={17} strokeWidth={2.6} />
            </button>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="flex items-center gap-2.5">
                <fact.icon size={15} className="shrink-0 text-wec-yellow" />
                <span>
                  <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-white/55">
                    {fact.label}
                  </span>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                    {fact.value}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-sm justify-self-center sm:max-w-md lg:justify-self-end"
        >
          <span
            aria-hidden
            className="absolute -bottom-4 -left-5 -z-10 h-full w-full rotate-[-5deg] bg-wec-yellow"
          />
          <div className="relative rotate-[2deg] bg-cream text-navy shadow-[0_30px_70px_rgba(2,10,30,0.45)] transition-transform duration-500 hover:rotate-0">
            <div className="flex items-center justify-between bg-wec-red px-4 py-2.5 text-white">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em]">
                Admit one · Innovance 5.0
              </span>
              <ScanLine size={14} />
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-[9px] font-bold uppercase leading-relaxed tracking-[0.18em] text-navy/60">
                  KIIT University
                  <br />
                  Bhubaneswar, Odisha
                </p>
                <span className="bg-navy px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-wec-yellow">
                  #INV05
                </span>
              </div>

              <p className="mt-5 font-display text-[4.6rem] font-black italic leading-[0.78] tracking-[-0.03em] text-navy sm:text-[5.4rem]">
                9—10
              </p>
              <p className="font-display text-3xl font-black uppercase italic leading-none text-wec-red sm:text-4xl">
                January 2027
              </p>

              <div className="my-5 border-t-2 border-dashed border-navy/25" />

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                {eventFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-navy/50">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11px] font-bold uppercase leading-snug tracking-[0.04em] text-navy">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-end justify-between gap-4 border-t border-navy/15 pt-4">
                <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-navy/55">
                  IoT Lab · KIIT
                </span>
                <span aria-hidden className="flex h-8 items-end gap-[2px]">
                  {[3, 7, 2, 8, 4, 9, 3, 6, 2, 8, 5, 3, 9, 4, 7, 2, 8, 5, 3, 7].map(
                    (height, i) => (
                      <span
                        key={i}
                        className="w-[2px] bg-navy/75"
                        style={{ height: `${height * 3.2}px` }}
                      />
                    ),
                  )}
                </span>
              </div>
            </div>
          </div>

          <span className="absolute -right-3 -top-5 grid h-20 w-20 rotate-6 place-items-center rounded-full border-2 border-cream bg-wec-red text-center text-white shadow-lg sm:-right-6 sm:h-24 sm:w-24">
            <span className="font-display text-2xl font-black italic leading-none sm:text-3xl">
              5th
            </span>
            <span className="mt-0.5 block font-mono text-[7px] font-bold uppercase tracking-[0.2em]">
              edition
            </span>
          </span>
        </motion.div>
      </div>

      <div className="relative border-t border-white/15 bg-navy/70">
        <Marquee duration={34} className="py-2.5">
          <div className="flex items-center gap-7 pr-7">
            {pillars.map((pillar, index) => (
              <span
                key={`${pillar.title}-${index}`}
                className="flex items-center gap-7 font-display text-xl font-bold uppercase italic tracking-wide text-white/70 sm:text-2xl"
              >
                {pillar.title}
                <span className="text-wec-yellow">✦</span>
              </span>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
