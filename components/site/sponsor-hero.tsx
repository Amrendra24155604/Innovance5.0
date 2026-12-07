"use client";

import { Button } from "@heroui/react";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin, ScanLine } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { site, pillars } from "@/lib/site";
import { Marquee } from "@/components/ui/marquee";
import { Sparkles } from "@/components/ui/sparkles";
import { Spotlight } from "@/components/ui/spotlight";
import { TiltCard } from "@/components/ui/tilt-card";
import { Countdown } from "./countdown";

const dossierRows = [
  { label: "Dates", value: "9—10 Jan 2027" },
  { label: "Venue", value: "KIIT University" },
  { label: "Organised by", value: "IoT Lab, KIIT" },
  { label: "Audience", value: "40,000+ students" },
  { label: "Format", value: "2 days · 4 headline acts" },
];

export function SponsorHero() {
  const reduce = useReducedMotion();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10 bg-carbon">
      <div className="absolute inset-0 -z-20 bg-grid opacity-[0.14]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_18%,rgba(225,6,0,0.16),transparent_38%),radial-gradient(circle_at_82%_74%,rgba(30,91,255,0.16),transparent_40%)]" />
      <Spotlight className="-left-52 top-0 -z-10" color="rgba(225,6,0,0.24)" />
      <Spotlight className="-right-40 bottom-0 -z-10" color="rgba(30,91,255,0.22)" delay={1.6} />
      <Sparkles className="-z-10 opacity-60" />

      <div className="pointer-events-none absolute right-[-3%] top-[6%] hidden select-none lg:block">
        <span className="text-outline-faint font-display text-[24rem] font-black italic leading-none">
          05
        </span>
      </div>
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-full w-[3px] bg-gradient-to-b from-wec-red via-wec-blue to-wec-yellow" />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
            <span className="flex items-center gap-2 text-wec-yellow">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-wec-yellow" />
              {site.kicker}
            </span>
            <span className="h-3 w-px bg-white/20" />
            <span className="text-white/50">{site.brochure} · 2027</span>
          </div>

          <p className="mt-8 font-mono text-[10px] font-bold uppercase tracking-[0.38em] text-white/55 sm:text-xs">
            IoT Lab, KIIT presents
          </p>

          <h1 className="mt-2 font-display font-black uppercase italic leading-[0.78] tracking-[-0.025em]">
            <span className="block text-[clamp(4.2rem,11.5vw,10.5rem)] text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.55)]">
              Innovance
            </span>
            <span className="mt-1 flex items-end gap-4 sm:gap-6">
              <span className="relative block text-[clamp(5.4rem,13.5vw,12.5rem)] text-wec-red">
                5.0
                <span className="absolute -right-4 bottom-4 hidden h-3 w-20 -skew-x-[30deg] bg-wec-yellow sm:block lg:w-32" />
              </span>
              <span className="mb-4 hidden max-w-48 border-l-2 border-wec-yellow/80 pl-3 font-mono text-[11px] font-bold not-italic uppercase leading-relaxed tracking-[0.16em] text-white/75 md:block">
                Fifth edition
                <br />
                Event brochure
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {site.tagline}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
            The flagship event of IoT Lab, KIIT returns for its fifth edition with a two-day
            hackathon, a DJ night, a Game Dev event or guest speaker, and a comedy close at KIIT.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              onPress={() => scrollTo("event")}
              className="h-12 w-full gap-2 px-6 text-xs sm:w-auto"
            >
              Explore the event
              <ArrowUpRight size={16} strokeWidth={2.6} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onPress={() => scrollTo("programme")}
              className="h-12 w-full gap-2 border-white/25 px-6 text-xs text-white hover:border-wec-yellow hover:text-wec-yellow sm:w-auto"
            >
              See the programme
              <ArrowDown size={15} strokeWidth={2.4} />
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-end gap-6">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
                The countdown is on
              </p>
              <Countdown />
            </div>
            <div className="hidden h-16 w-px bg-white/10 sm:block" />
            <div className="space-y-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-xs">
              <p className="text-[10px] font-bold tracking-[0.24em] text-white/70">Join us on</p>
              <p className="flex items-center gap-2 text-white/80">
                <CalendarDays size={14} className="text-wec-red" />
                {site.dates}
              </p>
              <p className="flex items-center gap-2 text-white/80">
                <MapPin size={14} className="text-wec-blue" />
                {site.venue}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-md justify-self-center lg:justify-self-end"
        >
          <TiltCard className="relative">
            <div className="absolute -inset-8 -z-10 bg-wec-red/15 blur-3xl" />
            <div className="clip-corner relative overflow-hidden border border-white/20 bg-[#080d16]/90 shadow-[0_35px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              <div className="flex items-center justify-between bg-wec-red px-5 py-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                  Event dossier
                </span>
                <ScanLine size={15} className="text-white" />
              </div>

              <div className="relative p-5 sm:p-6">
                <div className="absolute right-4 top-4 h-16 w-16 rounded-full border border-white/15" />
                <div className="absolute right-7 top-7 h-10 w-10 rounded-full border border-wec-yellow/40" />

                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                      Edition
                    </p>
                    <p className="mt-1 font-display text-6xl font-black italic leading-none text-white">
                      05
                    </p>
                  </div>
                  <div className="relative z-10 text-right">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                      Year
                    </p>
                    <p className="font-display text-2xl font-black italic text-wec-yellow">2027</p>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-dashed border-white/15 py-5 font-mono text-[10px] uppercase tracking-[0.12em]">
                  {dossierRows.map((row) => (
                    <div key={row.label}>
                      <p className="text-white/55">{row.label}</p>
                      <p className="mt-1 leading-snug text-white">{row.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                      {site.venueShort}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                      {site.dateShort}
                    </p>
                  </div>
                  <div aria-hidden className="flex h-9 items-end gap-[2px]">
                    {[3, 7, 2, 8, 4, 9, 3, 6, 2, 8, 5, 3, 9, 4, 7, 2, 8, 5].map((height, i) => (
                      <span
                        key={i}
                        className="w-[2px] bg-white/70"
                        style={{ height: `${height * 4}px` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-wec-yellow">
                    IoT Lab · KIIT · Event dossier
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                    #INV05
                  </span>
                </div>
              </div>
            </div>

          </TiltCard>
        </motion.div>
      </div>

      <div className="border-t border-white/10 bg-black/35">
        <Marquee duration={30} className="py-3">
          <div className="flex items-center gap-8 pr-8">
            {pillars.map((pillar, index) => (
              <span
                key={`${pillar.title}-${index}`}
                className="flex items-center gap-8 font-display text-2xl font-bold uppercase italic tracking-wide text-white/45"
              >
                {pillar.title}
                <span className="text-wec-red">◆</span>
              </span>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
