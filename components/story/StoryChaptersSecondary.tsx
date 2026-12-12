"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import {
  contacts,
  experience,
  lab,
  pillars,
  primaryTiers,
  recentEvents,
  site,
  sponsorProof,
} from "@/lib/site";
import { RevealBlock, SplitHeadline } from "./StoryText";

export function StoryChaptersSecondary() {
  return (
    <>
      {/* SECTION 05 — PERFORMANCE */}
      <section
        id="performance"
        data-story-chapter="5"
        className="relative flex min-h-[110svh] items-center overflow-hidden px-4 py-24 sm:px-6 lg:px-10"
      >
        {/* Subtle electric-blue motion-trail lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-6 opacity-35"
        >
          <div className="bg-electric-glow h-[1px] w-3/4" />
          <div className="ml-auto h-[1px] w-2/3 bg-red/70" />
          <div className="bg-electric-glow h-[1px] w-1/2" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-red">
                05 — Performance · Two-Day Lineup
              </p>
              <SplitHeadline
                text="Four stages. Zero filler."
                className="mt-2 font-display text-4xl font-black uppercase italic leading-[0.92] text-white sm:text-6xl"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ice/85">
              Hackathon, Game Dev, EDM Night, and Social Night — built to keep
              momentum from morning check-in to the final drop.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, idx) => (
              <RevealBlock
                key={p.title}
                delay={idx * 0.06}
                className="border border-sky/20 bg-night/85 p-6 backdrop-blur-md transition-colors hover:border-electric"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky">
                    STAGE 0{idx + 1}
                  </span>
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: p.accent }}
                  />
                </div>
                <h3 className="mt-4 font-display text-3xl font-black uppercase italic text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ice/85">
                  {p.description}
                </p>
                <p className="mt-5 border-t border-sky/15 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                  {p.venue}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — TECHNOLOGY (IoT Lab + Blueprint Diagram) */}
      <section
        id="technology"
        data-story-chapter="6"
        className="relative flex min-h-[115svh] items-center px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="border border-sky/25 bg-navy/85 p-6 backdrop-blur-md sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky">
                06 — Technology · Est. {lab.established}
              </p>
              <SplitHeadline
                text="IoT Lab, KIIT"
                className="mt-2 font-display text-4xl font-black uppercase italic leading-[0.95] text-white sm:text-6xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-ice/90 sm:text-base">
                {lab.intro}
              </p>

              {/* Minimal animated telemetry schematic */}
              <div className="mt-6 border border-sky/20 bg-night/80 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-sky">
                  <span>11 ACTIVE DOMAINS</span>
                  <span className="text-yellow">CENTRE OF EXCELLENCE</span>
                </div>
                <svg
                  viewBox="0 0 320 56"
                  className="mt-3 h-12 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 36 L45 36 L65 14 L110 14 L130 42 L185 42 L205 20 L260 20 L280 36 L320 36"
                    fill="none"
                    stroke="#1E46E6"
                    strokeWidth="2"
                  />
                  <path
                    d="M0 36 L45 36 L65 14 L110 14 L130 42 L185 42 L205 20 L260 20 L280 36 L320 36"
                    fill="none"
                    stroke="#0096FF"
                    strokeWidth="2"
                    strokeDasharray="18 14"
                    className="track-dash"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {lab.techDomains.map((d) => (
              <RevealBlock
                key={d.number}
                className="border border-sky/20 bg-night/80 p-5 backdrop-blur-md"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric">
                  TECH // {d.number}
                </span>
                <h3 className="mt-2 font-display text-2xl font-black uppercase italic text-white">
                  {d.name}
                </h3>
                <p className="mt-1 text-sm text-ice/80">{d.detail}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — FINAL CINEMATIC EXPERIENCE (Payoff, Proof & Tiers) */}
      <section
        id="showcase"
        data-story-chapter="7"
        className="relative flex min-h-[115svh] items-center px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="border border-electric/35 bg-brand-diagonal p-8 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-yellow">
                07 — {experience.kicker}
              </p>
              <SplitHeadline
                text={experience.headline}
                className="mt-2 font-display text-5xl font-black uppercase italic leading-[0.92] text-white sm:text-6xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-ice">
                {experience.intro}
              </p>
              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="font-display text-5xl font-black italic text-yellow">
                  {experience.prize.value}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-white">
                  {experience.prize.label}
                </p>
                <p className="mt-2 text-xs text-ice/85">
                  {experience.prize.note}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {sponsorProof.map((sp) => (
                  <RevealBlock
                    key={sp.label}
                    className="border border-sky/20 bg-night/85 p-4 backdrop-blur-md"
                  >
                    <p className="font-display text-3xl font-black italic text-white">
                      {sp.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sky">
                      {sp.label}
                    </p>
                  </RevealBlock>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {primaryTiers.map((tier) => (
                  <RevealBlock
                    key={tier.id}
                    className="border border-sky/25 bg-navy/85 p-5 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky">
                        {tier.role}
                      </span>
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: tier.accent }}
                      />
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-black uppercase italic text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-1 font-display text-xl font-bold italic text-electric">
                      {tier.price}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ice/80">
                      {tier.description}
                    </p>
                  </RevealBlock>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 border border-sky/20 bg-night/80 p-4 backdrop-blur-md">
                {recentEvents.map((ev) => (
                  <span
                    key={ev.name}
                    className="border border-sky/20 bg-navy px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ice"
                  >
                    {ev.name} · <span className="text-sky">{ev.metric}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — CONCLUSION & MINIMAL FOOTER */}
      <footer
        id="conclusion"
        data-story-chapter="8"
        className="relative border-t border-sky/20 bg-night/90 px-4 pb-12 pt-24 backdrop-blur-md sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-electric">
                08 — Conclusion · {site.dateLong}
              </p>
              <SplitHeadline
                text="Partner with Innovance 5.0."
                className="mt-3 font-display text-5xl font-black uppercase italic leading-[0.9] text-white sm:text-7xl"
              />
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ice/85 sm:text-base">
                {site.address}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${site.email}`}
                  className="clip-corner-sm inline-flex items-center gap-2 bg-electric px-5 py-3 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors hover:bg-royal"
                >
                  <Mail className="h-4 w-4" /> {site.email}
                </motion.a>
                <Link
                  href="/motorsport"
                  className="inline-flex items-center gap-2 border border-sky/35 bg-navy px-5 py-3 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors hover:border-electric"
                >
                  Interactive 3D Showroom <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/kiit"
                  className="inline-flex items-center gap-2 border border-sky/25 px-5 py-3 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-ice transition-colors hover:border-sky hover:text-white"
                >
                  KIIT & KISS <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {contacts.slice(0, 4).map((c) => (
                <a
                  key={c.name}
                  href={c.href}
                  className="flex items-center justify-between border border-sky/20 bg-navy/75 p-4 transition-colors hover:border-electric"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky">
                      {c.role}
                    </p>
                    <p className="mt-1 font-display text-xl font-bold uppercase italic text-white">
                      {c.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ice/85">
                      {c.phone}
                    </p>
                  </div>
                  <Phone className="h-4 w-4 text-electric" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sky/15 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ice/70 sm:flex-row sm:items-center">
            <span>
              {site.name} {site.edition} · {site.org}
            </span>
            <span>{site.venue}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
