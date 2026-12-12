"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Cpu,
  Gamepad2,
  Layers,
  Mail,
  Music,
  Phone,
  Sparkles,
  Timer,
} from "lucide-react";
import {
  contacts,
  credibility,
  editions,
  experience,
  lab,
  legacyCallout,
  pillars,
  primaryTiers,
  site,
  sponsorProof,
  story,
} from "@/lib/site";
import { useStoryScroll } from "@/components/story/LenisProvider";
import { SplitHeadline } from "@/components/story/StoryText";
import { CountUp } from "@/components/ui/count-up";
import { StickyCardStack } from "./StickyCardStack";
import { DirectionalCard, StaggeredDeck } from "./MotionCard";
import {
  AdditionalCoordinators,
  PayoffAndTrackRecordAdditions,
  StoryChaptersAddition,
} from "./MissingWebsite2Cards";
import { FoundingFacultyAndNonTech } from "./FoundingFacultyAndNonTech";
import { TrackRecordSection } from "./TrackRecordSection";

function ChapterRule({
  num,
  label,
  align = "left",
  accentClass = "bg-red",
}: {
  num: string;
  label: string;
  align?: "left" | "right";
  accentClass?: string;
}) {
  return (
    <div className="mx-auto mb-8 w-full max-w-7xl">
      <div
        className={`flex items-center gap-4 ${align === "right" ? "flex-row-reverse" : ""
          }`}
      >
        <div className="inline-flex items-center gap-2.5">
          <span className={`h-2 w-2 ${accentClass}`} />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-ice">
            CH {num} {"//"} {label}
          </span>
        </div>
        <div className="relative h-[1px] flex-1 bg-white/15">
          <span
            className={`absolute top-0 h-[2px] w-16 ${accentClass} ${align === "right" ? "right-0" : "left-0"
              }`}
          />
        </div>
      </div>
    </div>
  );
}

export function ShowroomSections() {
  const { scrollToSection } = useStoryScroll();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const ids = el.querySelectorAll("[data-hero-id]");
      const title = el.querySelector("[data-hero-title]");
      const bodies = el.querySelectorAll("[data-hero-body]");
      const stage = el.querySelector("[data-hero-stage]");

      if (ids.length) {
        gsap.fromTo(
          ids,
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (title) {
        gsap.fromTo(
          title,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            delay: 0.12,
            ease: "power4.out",
            clearProps: "transform",
          }
        );
      }

      if (bodies.length) {
        gsap.fromTo(
          bodies,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            delay: 0.28,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (stage) {
        gsap.to(stage, {
          y: -28,
          autoAlpha: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "25% top",
            end: "75% top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION 01 — HERO OPENING (Editorial Typography LEFT · Approaching BMW RIGHT) */}
      ```tsx
      <section
        ref={heroRef}
        id="opening"
        data-story-chapter="1"
        className="relative flex min-h-[100svh] flex-col justify-between px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:px-10"
      >
        <div
          data-hero-id
          className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2 rounded-sm border border-red bg-red px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:gap-2.5 sm:px-3.5 sm:text-[11px] sm:tracking-[0.2em]">
            <span className="h-2 w-2 shrink-0 bg-white" />
            {site.org} · {site.brochure}
          </span>

          <span className="hidden rounded-sm border border-electric/60 bg-night/90 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-sky sm:inline">
            {site.dateShort}
          </span>
        </div>

        <div className="mx-auto w-full max-w-7xl pt-10 sm:pt-12 lg:pt-14">
          <div data-hero-stage className="max-w-xl lg:w-[48%] lg:max-w-none">
            <div data-hero-id className="flex items-center gap-3">
              <span className="h-[2px] w-9 shrink-0 bg-red" />
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-yellow sm:text-xs sm:tracking-[0.3em]">
                01 — {site.kicker}
              </p>
            </div>

            <h1
              data-hero-title
              className="mt-4 whitespace-nowrap font-display text-[clamp(2.35rem,11vw,4.5rem)] font-black uppercase italic leading-[0.84] tracking-[-0.04em] text-white sm:mt-5 sm:text-[clamp(2.8rem,7.1vw,7.75rem)] sm:leading-[0.82] sm:tracking-[-0.045em] xl:text-[8.25rem]"
            >
              <span className="inline">{site.name} </span>
              <span className="inline text-red">{site.edition}</span>
            </h1>

            <p
              data-hero-body
              className="mt-5 max-w-md border-l-[3px] border-red pl-4 font-sans text-sm font-medium leading-[1.65] tracking-[0.015em] text-ice/90 sm:mt-7 sm:pl-5 sm:text-base sm:leading-[1.8] lg:text-[17px]"
            >
              {site.description}
            </p>
          </div>
        </div>

        <div
          data-hero-body
          className="mx-auto flex w-full max-w-7xl items-end justify-between gap-4 pt-8"
        >
          <button
            type="button"
            onClick={() => scrollToSection("identity")}
            className="group inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:text-electric sm:text-xs sm:tracking-[0.22em]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-red transition-colors group-hover:bg-electric">
              <ArrowDown className="h-4 w-4 text-white" />
            </span>
            Explore the story
          </button>

          <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-sky md:inline">
            {site.tagline}
          </span>
        </div>
      </section>

      {/* SECTION 02 — BRAND IDENTITY (Dominant Editorial Card LEFT 46% · BMW RIGHT 45%) */}
      <section
        id="identity"
        data-story-chapter="2"
        className="relative flex min-h-[100svh] flex-col justify-center px-4 pb-20 pt-[34svh] sm:px-6 lg:px-10 lg:py-28"
      >
        <ChapterRule num="02" label="BRAND IDENTITY" align="left" accentClass="bg-red" />

        <div className="mx-auto w-full max-w-7xl">
          <DirectionalCard
            direction="left"
            className="card-surface clip-corner-sm mx-auto w-full max-w-3xl border-2 border-[#C8102E] p-5 sm:p-10 lg:mx-0 lg:w-[51%] lg:max-w-none"
          >
            <div
              className="-m-5 p-5 sm:-m-10 sm:p-10"
              style={{
                backgroundColor: "transparent",
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='144' height='144'%3E%3Crect width='72' height='72' fill='%23000000' fill-opacity='0.5'/%3E%3Crect x='72' width='72' height='72' fill='%23FFFFFF' fill-opacity='0.5'/%3E%3Crect y='72' width='72' height='72' fill='%23FFFFFF' fill-opacity='0.20'/%3E%3Crect x='72' y='72' width='72' height='72' fill='%23000000' fill-opacity='0.5'/%3E%3C/svg%3E\")",
                backgroundSize: "144px 144px",
              }}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-white [-webkit-text-stroke:0.7px_#000000]">
                02 — BRAND IDENTITY
              </p>

              <SplitHeadline
                text={story.headline}
                className="mt-3 font-display text-4xl font-black uppercase italic leading-[0.94] text-white [-webkit-text-stroke:0.8px_#000000] sm:text-5xl"
              />

              <p className="mt-5 font-sans text-sm font-semibold leading-relaxed text-white [-webkit-text-stroke:0.5px_#000000] sm:text-base">
                {story.intro}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#C8102E]/40 pt-6">
                {credibility.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl font-black italic text-white tabular-nums [-webkit-text-stroke:0.8px_#000000] sm:text-5xl">
                      {stat.count !== undefined ? (
                        <CountUp value={stat.count} suffix={stat.suffix} />
                      ) : (
                        stat.value
                      )}
                    </p>

                    <p className="mt-1 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8102E] [-webkit-text-stroke:0.5px_#000000]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </DirectionalCard>
        </div>

        <StoryChaptersAddition />
      </section>

      {/* SECTION 03 — LEGACY (BMW LEFT 45% · Navy Callout + 3-Col Horizontal Ice Cards RIGHT 48%) */}
      <section
        id="legacy"
        data-story-chapter="3"
        className="relative flex min-h-[105svh] flex-col justify-center px-4 pb-20 pt-[34svh] sm:px-6 lg:px-10 lg:py-28"
      >
        <ChapterRule num="03" label="INNOVANCE LEGACY" align="right" accentClass="bg-yellow" />
        <div className="mx-auto flex w-full max-w-7xl justify-end">
          <div className="mx-auto w-full max-w-2xl space-y-5 lg:mx-0 lg:w-[48%] lg:max-w-none">
            <DirectionalCard
              direction="right"
              className="card-text-outline card-surface clip-corner-sm border border-sky/25 border-l-4 border-l-yellow bg-navy/88 p-7 backdrop-blur-[3px] sm:p-9"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-yellow">
                  03 — INNOVANCE LEGACY
                </p>
                <span className="hidden h-2 w-10 bg-red sm:block" />
              </div>
              <SplitHeadline
                text="Four editions of campus engineering."
                className="mt-2 font-display text-4xl font-black uppercase italic leading-[0.94] text-white sm:text-5xl"
              />
              <p className="mt-3 font-sans text-sm leading-relaxed text-ice">
                {legacyCallout.quote}
              </p>
            </DirectionalCard>

            <StaggeredDeck
              direction="right"
              className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-3"
            >
              {editions.map((ed, idx) => {
                const topBorder =
                  idx === 0
                    ? "border-t-red"
                    : idx === 1
                      ? "border-t-yellow"
                      : "border-t-royal";
                const accentBar =
                  idx === 0
                    ? "bg-red"
                    : idx === 1
                      ? "bg-yellow"
                      : "bg-royal";
                return (
                  <article
                    key={ed.id}
                    data-deck-item
                    className={`card-text-outline card-surface group clip-corner-sm flex flex-col justify-between border border-navy/15 border-t-4 ${topBorder} bg-ice/88 p-5 backdrop-blur-[3px] hover:border-navy/40`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-navy">
                          03 // 0{idx + 1}
                        </span>
                        <span className="border border-navy/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-night">
                          {ed.edition}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-black uppercase italic leading-none text-night">
                        INNOVANCE {ed.edition}
                      </h3>
                      <p className="mt-2.5 font-sans text-xs leading-relaxed text-navy">
                        {ed.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3">
                      <div className="relative h-[1px] w-full bg-navy/15">
                        <span
                          className={`absolute left-0 top-0 h-[2px] w-8 transition-all duration-300 group-hover:w-14 ${accentBar}`}
                        />
                      </div>
                      <div className="mt-2.5 flex items-baseline justify-between gap-2">
                        <span className="font-display text-2xl font-black italic text-red tabular-nums">
                          {ed.stats[0].value}
                        </span>
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-royal">
                          {ed.stats[0].label}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </StaggeredDeck>
          </div>
        </div>
      </section>

      {/* SECTION 04 — PERFORMANCE & LINEUP (Colour-Blocked 2x2 Grid LEFT 48% · BMW RIGHT 45%) */}
      <section
        id="performance"
        data-story-chapter="4"
        className="relative flex min-h-[105svh] flex-col justify-center px-4 pb-20 pt-[34svh] sm:px-6 lg:px-10 lg:py-28"
      >
        <ChapterRule num="04" label="TWO-DAY LINEUP" align="left" accentClass="bg-electric" />
        <div className="mx-auto w-full max-w-7xl">
          <div className="mx-auto w-full max-w-2xl space-y-5 lg:mx-0 lg:w-[48%] lg:max-w-none">
            <DirectionalCard
              direction="left"
              className="card-text-outline card-surface clip-corner-sm flex items-end justify-between gap-4 border border-sky/25 border-l-4 border-l-red bg-navy/88 p-7 backdrop-blur-[3px] sm:p-9"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-yellow">
                  04 — PERFORMANCE · TWO-DAY LINEUP
                </p>
                <SplitHeadline
                  text="Four stages. Zero filler."
                  className="mt-2 font-display text-4xl font-black uppercase italic leading-[0.92] text-white sm:text-5xl"
                />
              </div>
              <span className="text-outline hidden font-display text-6xl font-black italic leading-none sm:block">
                04
              </span>
            </DirectionalCard>

            <StaggeredDeck
              direction="left"
              className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2"
            >
              {pillars.map((p, idx) => {
                const cardTheme =
                  idx === 0
                    ? "bg-red/88 text-white border-white/20 hover:border-yellow"
                    : idx === 1
                      ? "bg-yellow/88 text-night border-night/15 hover:border-night"
                      : idx === 2
                        ? "bg-royal/88 text-white border-white/20 hover:border-sky"
                        : "bg-ice/88 text-night border-navy/15 hover:border-red";
                const subText =
                  idx === 1 || idx === 3 ? "text-navy" : "text-ice";
                const iconBorder =
                  idx === 1 || idx === 3
                    ? "border-night/25 text-night"
                    : "border-white/30 text-white";
                const ruleBase =
                  idx === 1 || idx === 3 ? "bg-night/15" : "bg-white/20";
                const ruleAccent =
                  idx === 0
                    ? "bg-yellow"
                    : idx === 1
                      ? "bg-red"
                      : idx === 2
                        ? "bg-sky"
                        : "bg-royal";
                const StageIcon =
                  p.icon === "timer"
                    ? Timer
                    : p.icon === "gamepad"
                      ? Gamepad2
                      : p.icon === "music"
                        ? Music
                        : Sparkles;

                return (
                  <article
                    key={p.title}
                    data-deck-item
                    className={`card-text-outline card-surface group clip-corner-sm flex min-h-[215px] flex-col justify-between border p-6 backdrop-blur-[3px] ${cardTheme}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-7 w-7 items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${iconBorder}`}
                          >
                            <StageIcon className="h-3.5 w-3.5" />
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
                            STAGE 0{idx + 1}
                          </span>
                        </div>
                        <span className="font-display text-2xl font-black italic tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-display text-3xl font-black uppercase italic leading-none">
                        {p.title}
                      </h3>
                      <p
                        className={`mt-2 font-sans text-xs leading-relaxed sm:text-sm ${subText}`}
                      >
                        {p.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3">
                      <div className={`relative h-[1px] w-full ${ruleBase}`}>
                        <span
                          className={`absolute left-0 top-0 h-[2px] w-10 transition-all duration-300 group-hover:w-16 ${ruleAccent}`}
                        />
                      </div>
                      <p
                        className={`mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] ${subText}`}
                      >
                        {p.venue}
                      </p>
                    </div>
                  </article>
                );
              })}
            </StaggeredDeck>
          </div>
        </div>
      </section>

      {/* SECTION 05 — INNOVATION & IOT LAB (BMW LEFT 45% · Dominant IoT Lab Main Card + Secondary Cards Underneath RIGHT 48%) */}
      <section
        id="technology"
        data-story-chapter="5"
        className="relative flex min-h-[110svh] flex-col justify-center px-4 pb-20 pt-[34svh] sm:px-6 lg:px-10 lg:py-28"
      >
        <ChapterRule num="05" label="IOT LAB, KIIT" align="right" accentClass="bg-electric" />
        <div className="mx-auto flex w-full max-w-7xl justify-end">
          <div className="mx-auto w-full max-w-2xl space-y-5 lg:mx-0 lg:w-[48%] lg:max-w-none">
            {/* MAIN FEATURE CARD — Full Width Upper Anchor */}
            <DirectionalCard
              direction="right"
              className="card-text-outline card-surface group clip-corner-sm flex min-h-[245px] flex-col justify-between border border-sky/30 border-t-4 border-t-electric bg-navy/88 p-8 backdrop-blur-[3px] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.26em] text-electric">
                    05 — INNOVATION · EST. {lab.established}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center border border-sky/30 text-sky transition-transform duration-200 group-hover:scale-105">
                    <Layers className="h-4 w-4" />
                  </span>
                </div>
                <SplitHeadline
                  text="IoT Lab, KIIT"
                  className="mt-4 font-display text-5xl font-black uppercase italic leading-[0.9] text-white sm:text-6xl"
                />
              </div>

              <div className="mt-6 pt-4">
                <div className="relative h-[1px] w-full bg-white/15">
                  <span className="absolute left-0 top-0 h-[2px] w-16 bg-electric transition-all duration-300 group-hover:w-28" />
                </div>
                <p className="mt-4 font-sans text-sm leading-relaxed text-ice sm:text-base">
                  {lab.intro}
                </p>
              </div>
            </DirectionalCard>

            {/* SECONDARY CARDS — 6 Domains Balanced Underneath */}
            <StaggeredDeck
              direction="right"
              className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2"
            >
              {lab.techDomains.map((d, idx) => {
                const style =
                  idx === 0
                    ? "bg-ice/88 text-night border-navy/15 border-t-4 border-t-red hover:border-red"
                    : idx === 1
                      ? "bg-royal/88 text-white border-white/20 hover:border-yellow"
                      : idx === 2
                        ? "bg-night/88 text-white border-sky/25 hover:border-electric"
                        : idx === 3
                          ? "bg-red/88 text-white border-white/20 hover:border-yellow"
                          : idx === 4
                            ? "bg-yellow/88 text-night border-night/15 hover:border-night"
                            : "bg-navy/88 text-white border-sky/25 hover:border-electric";
                const tagColor =
                  idx === 0 || idx === 4
                    ? "text-red"
                    : idx === 2 || idx === 5
                      ? "text-electric"
                      : "text-yellow";
                const descColor =
                  idx === 0 || idx === 4 ? "text-navy" : "text-ice";

                return (
                  <article
                    key={d.number}
                    data-deck-item
                    className={`card-text-outline card-surface clip-corner-sm flex flex-col justify-between border p-5 backdrop-blur-[3px] sm:p-6 ${style}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${tagColor}`}
                        >
                          DOMAIN {"//"} {d.number}
                        </span>
                        {idx === 0 && <Cpu className="h-3.5 w-3.5 text-night" />}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-black uppercase italic leading-tight">
                        {d.name}
                      </h3>
                    </div>
                    <p
                      className={`mt-2.5 font-sans text-xs leading-relaxed ${descColor}`}
                    >
                      {d.detail}
                    </p>
                  </article>
                );
              })}
            </StaggeredDeck>

            {/* Timing-Board Stats Strip Underneath */}
            <DirectionalCard
              direction="right"
              className="card-text-outline card-surface clip-corner-sm grid grid-cols-2 divide-y divide-sky/15 border border-sky/25 bg-night/88 backdrop-blur-[3px] sm:grid-cols-4 sm:divide-x sm:divide-y-0"
            >
              {lab.stats.map((st) => (
                <div key={st.label} className="p-4 sm:p-5">
                  <p className="font-display text-2xl font-black italic text-yellow sm:text-3xl tabular-nums">
                    {st.count}
                    {st.suffix}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-sky">
                    {st.label}
                  </p>
                </div>
              ))}
            </DirectionalCard>
          </div>
        </div>
        <FoundingFacultyAndNonTech />
      </section>

      {/* SECTION 06 — PAYOFF & TIERS (Progressive Scroll-Over Stack LEFT 48% · BMW RIGHT 45%) */}
      <section
        id="prizes"
        data-story-chapter="6"
        className="relative px-4 pb-20 pt-[34svh] sm:px-6 lg:px-10 lg:py-28"
      >
        <ChapterRule num="06" label="PAYOFF & PARTNERSHIPS" align="left" accentClass="bg-yellow" />
        <div className="mx-auto w-full max-w-7xl">
          <StickyCardStack className="mx-auto w-full max-w-2xl space-y-6 pb-8 lg:mx-0 lg:w-[48%] lg:max-w-none">
            {/* Primary Yellow Anchor Card */}
            <div
              data-stack-card
              className="card-text-outline card-stack-surface clip-corner-sm border border-night/15 bg-yellow/88 p-8 text-night backdrop-blur-[3px] sm:p-10 md:sticky"
              style={{ top: "5rem", zIndex: 10 }}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-navy">
                  06 — {experience.kicker}
                </p>
                <span className="flex h-8 w-8 items-center justify-center border border-night/25 text-night">
                  <Award className="h-4 w-4" />
                </span>
              </div>
              <SplitHeadline
                text={experience.headline}
                className="mt-3 font-display text-4xl font-black uppercase italic leading-[0.92] text-night sm:text-5xl"
              />
              <div className="mt-6 flex items-baseline gap-4 border-t border-night/20 pt-5">
                <span className="font-display text-4xl font-black italic text-red sm:text-5xl tabular-nums">
                  {experience.prize.value}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                  {experience.prize.label}
                </span>
              </div>
            </div>

            {/* Scroll-Over 1: Featured Red Platinum Tier */}
            {primaryTiers.slice(0, 1).map((tier) => (
              <article
                key={tier.id}
                data-stack-card
                className="card-text-outline card-stack-surface group clip-corner-sm border border-white/20 bg-red/88 p-7 text-white backdrop-blur-[3px] hover:border-yellow sm:p-8 md:sticky"
                style={{ top: "6.1rem", zIndex: 20 }}
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/25 pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-yellow">
                      TIER 01 {"//"} {tier.role}
                    </span>
                    <h3 className="mt-1 font-display text-3xl font-black uppercase italic text-white sm:text-4xl">
                      {tier.name}
                    </h3>
                  </div>
                  <p className="font-display text-3xl font-black italic text-yellow tabular-nums">
                    {tier.price}
                  </p>
                </div>
                <div className="mt-4 pt-2">
                  <div className="relative h-[1px] w-full bg-white/20">
                    <span className="absolute left-0 top-0 h-[2px] w-12 bg-yellow transition-all duration-300 group-hover:w-20" />
                  </div>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-white">
                    {tier.description}
                  </p>
                </div>
              </article>
            ))}

            {/* Scroll-Over 2: Diamond (Royal) & Gold (Ice) Side-by-Side */}
            <div
              data-stack-card
              className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:sticky"
              style={{ top: "7.2rem", zIndex: 21 }}
            >
              {primaryTiers.slice(1).map((tier, idx) => (
                <article
                  key={tier.id}
                  className={`card-text-outline card-stack-surface group clip-corner-sm flex flex-col justify-between border p-6 backdrop-blur-[3px] ${idx === 0
                    ? "border-white/20 bg-royal/88 text-white hover:border-yellow"
                    : "border-navy/15 bg-ice/88 text-night hover:border-red"
                    }`}
                >
                  <div className="flex items-baseline justify-between gap-2 border-b border-current/15 pb-3">
                    <div>
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${idx === 0 ? "text-yellow" : "text-royal"
                          }`}
                      >
                        TIER 0{idx + 2} {"//"} {tier.role}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-black uppercase italic">
                        {tier.name}
                      </h3>
                    </div>
                    <p
                      className={`font-display text-2xl font-black italic tabular-nums ${idx === 0 ? "text-yellow" : "text-red"
                        }`}
                    >
                      {tier.price}
                    </p>
                  </div>
                  <p
                    className={`mt-3 font-sans text-xs leading-relaxed sm:text-sm ${idx === 0 ? "text-ice" : "text-navy"
                      }`}
                  >
                    {tier.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Scroll-Over 3: Timing-Board Proof Strip */}
            <div
              data-stack-card
              className="card-text-outline card-stack-surface clip-corner-sm grid grid-cols-2 divide-y divide-sky/15 border border-sky/25 bg-navy/88 backdrop-blur-[3px] sm:grid-cols-4 sm:divide-x sm:divide-y-0 md:sticky"
              style={{ top: "8.3rem", zIndex: 22 }}
            >
              {sponsorProof.map((sp) => (
                <div key={sp.label} className="p-5">
                  <p className="font-display text-2xl font-black italic text-yellow sm:text-3xl tabular-nums">
                    {sp.value}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ice">
                    {sp.label}
                  </p>
                </div>
              ))}
            </div>
          </StickyCardStack>
        </div>
        <PayoffAndTrackRecordAdditions />
      </section>

      {/* INDEPENDENT SECTION — TRACK RECORD // RECENT EVENTS */}
      <TrackRecordSection />

      {/* SECTION 07 — FINALE & CONTACT (BMW Showcased Above · Compact Solid Footer Below) */}
      <footer
        id="contact"
        data-story-chapter="7"
        className="relative pt-[30svh] sm:pt-[42svh]"
      >
        <div className="px-4 sm:px-6 lg:px-10">
          <ChapterRule num="07" label="PARTNER WITH US" align="left" accentClass="bg-red" />
        </div>
        <div className="w-full border-t-4 border-red bg-night px-4 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-10">
          <div className="mx-auto w-full max-w-none sm:max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-red">
                  07 — PARTNER WITH US · {site.dateLong}
                </p>
                <SplitHeadline
                  text="Make something real."
                  className="mt-3 font-display text-5xl font-black uppercase italic leading-[0.9] text-white sm:text-7xl"
                />
                <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-ice sm:text-base">
                  {site.address}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={`mailto:${site.email}`}
                    className="clip-corner-sm inline-flex items-center gap-2 bg-red px-5 py-3 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors hover:bg-electric"
                  >
                    <Mail className="h-4 w-4" /> {site.email}
                  </motion.a>
                  <Link
                    href="/bmw-preview"
                    className="inline-flex items-center gap-2 rounded-sm border border-electric bg-navy px-5 py-3 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors hover:bg-royal"
                  >
                    BMW 3D Preview <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/kiit"
                    className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-ice transition-colors hover:border-red hover:text-white"
                  >
                    KIIT & KISS <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {contacts.slice(0, 4).map((c) => (
                    <a
                      key={c.name}
                      href={c.href}
                      data-card-ready="true"
                      className="card-text-outline card-surface card-interactive group flex items-center justify-between rounded-sm border border-white/15 bg-navy/88 p-4 backdrop-blur-[3px] hover:border-red"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                          {c.role}
                        </p>
                        <p className="mt-1 font-display text-xl font-bold uppercase italic text-white">
                          {c.name}
                        </p>
                        <p className="mt-0.5 font-sans text-xs text-ice">
                          {c.phone}
                        </p>
                      </div>
                      <Phone className="h-4 w-4 text-red transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-12" />
                    </a>
                  ))}
                </div>
                <AdditionalCoordinators />
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ice sm:flex-row sm:items-center">
              <span>
                {site.name} {site.edition} · {site.org}
              </span>
              <span className="text-red">{site.venue}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
