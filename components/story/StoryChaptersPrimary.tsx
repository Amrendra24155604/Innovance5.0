"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { credibility, editions, legacyCallout, site, story } from "@/lib/site";
import { useStoryScroll } from "./LenisProvider";
import { RevealBlock, SplitHeadline } from "./StoryText";

gsap.registerPlugin(ScrollTrigger);

const ENGINEERING_DETAILS = [
  {
    code: "SYS-01",
    title: "Front Aero & Splitter",
    subtitle: "Hackathon · Campus 17",
    detail:
      "Two rounds across Campus 17 Auditorium and nine classrooms — precision problem-solving under real deadlines.",
  },
  {
    code: "SYS-02",
    title: "Wheel & Suspension Assembly",
    subtitle: "wheel_FL · wheel_FR · wheel_BL · wheel_BR",
    detail:
      "Four independent wheel assemblies leveled to y = 0.000 on the 5.0m chassis, synchronized to scroll velocity.",
  },
  {
    code: "SYS-03",
    title: "Rear Wing & Lighting Array",
    subtitle: "Day 1 & Day 2 Stages",
    detail:
      "From Lecture Halls C-011–013 to EDM Night at Campus 13 Indoor Stadium and Social Night at Campus 6.",
  },
] as const;

export function StoryChaptersPrimary() {
  const { scrollToSection } = useStoryScroll();
  const machineParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = machineParallaxRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 24 },
        {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION 01 — CINEMATIC OPENING */}
      <section
        id="opening"
        data-story-chapter="1"
        className="relative flex min-h-[100svh] flex-col justify-between px-4 pb-12 pt-24 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <span className="inline-flex items-center gap-2 border border-sky/25 bg-navy/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-sky backdrop-blur-sm">
            <span className="h-1.5 w-1.5 bg-yellow" />
            {site.org} · {site.brochure}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.24em] text-ice/80 sm:inline">
            {site.dateShort} · {site.venueShort}
          </span>
        </div>

        <div className="mx-auto w-full max-w-7xl pt-24 sm:pt-32">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-electric">
            01 — {site.kicker}
          </p>
          <SplitHeadline
            as="h1"
            immediate
            text={`${site.name} ${site.edition}`}
            className="mt-2 font-display text-6xl font-black uppercase italic leading-[0.88] tracking-tight text-white sm:text-8xl lg:text-[9rem]"
          />
          <RevealBlock delay={0.8} className="mt-4 max-w-xl">
            <p className="text-base leading-relaxed text-ice sm:text-lg">
              {site.description}
            </p>
          </RevealBlock>
        </div>

        <div className="mx-auto flex w-full max-w-7xl items-end justify-between pt-10">
          <button
            type="button"
            onClick={() => scrollToSection("identity")}
            className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-ice/90 transition-colors hover:text-electric"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-sky/35 bg-navy/70 transition-colors group-hover:border-electric">
              <ArrowDown className="h-4 w-4 text-electric" />
            </span>
            Scroll to begin the film
          </button>

          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-sky/80 md:inline">
            {site.tagline}
          </span>
        </div>
      </section>

      {/* SECTION 02 — BRAND IDENTITY */}
      <section
        id="identity"
        data-story-chapter="2"
        className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl border-l-2 border-electric bg-night/75 p-6 backdrop-blur-md sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky">
              02 — Brand Identity
            </p>
            <SplitHeadline
              text={story.headline}
              className="mt-3 font-display text-4xl font-black uppercase italic leading-[0.95] text-white sm:text-6xl"
            />
            <RevealBlock className="mt-5">
              <p className="text-base leading-relaxed text-ice/90 sm:text-lg">
                {story.intro}
              </p>
            </RevealBlock>

            <RevealBlock className="mt-8 grid grid-cols-2 gap-4 border-t border-sky/20 pt-6 sm:grid-cols-4">
              {credibility.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-black italic text-white sm:text-4xl">
                    {stat.value ?? `${stat.count}${stat.suffix ?? ""}`}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sky">
                    {stat.label}
                  </p>
                </div>
              ))}
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* SECTION 03 — THE MACHINE (Sticky Storytelling + Legacy) */}
      <section
        id="machine"
        data-story-chapter="3"
        className="relative min-h-[135svh] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div className="border border-sky/25 bg-navy/80 p-6 backdrop-blur-md sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-yellow">
                03 — The Machine & Legacy
              </p>
              <SplitHeadline
                text="Built in a lab. Driven on the main stage."
                className="mt-3 font-display text-4xl font-black uppercase italic leading-[0.95] text-white sm:text-5xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-ice/90 sm:text-base">
                {legacyCallout.quote}
              </p>
              <div className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-sky">
                <span className="h-[2px] w-8 bg-electric" />
                Scroll to orbit the chassis
              </div>
            </div>
          </div>

          <div
            ref={machineParallaxRef}
            className="flex flex-col gap-5 lg:col-span-5 lg:col-start-8"
          >
            {editions.map((ed) => (
              <RevealBlock
                key={ed.id}
                className="border border-sky/20 bg-night/80 p-6 backdrop-blur-md"
              >
                <div className="flex items-baseline justify-between border-b border-sky/15 pb-3">
                  <span className="font-display text-3xl font-black italic text-white">
                    INNOVANCE {ed.edition}
                  </span>
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: ed.accent }}
                  />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase italic text-sky">
                  {ed.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ice/85">
                  {ed.description}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-sky/15 pt-3">
                  {ed.stats.map((st) => (
                    <div key={st.label}>
                      <p className="font-display text-2xl font-black italic text-white">
                        {st.value}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky/85">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — ENGINEERING AND DETAILS */}
      <section
        id="engineering"
        data-story-chapter="4"
        className="relative flex min-h-[115svh] items-center px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky">
              04 — Engineering & Details
            </p>
            <SplitHeadline
              text="Precision across every surface."
              className="mt-2 font-display text-4xl font-black uppercase italic leading-[0.95] text-white sm:text-6xl"
            />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ENGINEERING_DETAILS.map((item) => (
              <RevealBlock
                key={item.code}
                className="group border border-sky/25 bg-navy/80 p-6 backdrop-blur-md transition-colors hover:border-electric"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-electric">
                    {item.code}
                  </span>
                  <ArrowRight className="h-4 w-4 text-sky/60 transition-transform group-hover:translate-x-1 group-hover:text-electric" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase italic text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-yellow">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ice/85">
                  {item.detail}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
