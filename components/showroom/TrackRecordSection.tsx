"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, GitBranch, Globe2, Lightbulb, Shield } from "lucide-react";
import { recentEvents } from "@/lib/site";
import { SplitHeadline } from "@/components/story/StoryText";

gsap.registerPlugin(ScrollTrigger);

const eventIcons = {
  code: Code2,
  shield: Shield,
  lightbulb: Lightbulb,
  globe: Globe2,
  git: GitBranch,
} as const;

const CARD_THEMES = [
  {
    surface:
      "bg-red/88 text-white border-white/20 hover:border-yellow lg:col-span-3",
    iconBox: "border-white/30 text-white",
    metric: "text-yellow border-white/25",
    desc: "text-ice",
    rule: "bg-yellow",
  },
  {
    surface:
      "bg-royal/88 text-white border-white/20 hover:border-yellow lg:col-span-3",
    iconBox: "border-white/30 text-white",
    metric: "text-yellow border-white/25",
    desc: "text-ice",
    rule: "bg-sky",
  },
  {
    surface:
      "bg-yellow/88 text-night border-night/15 hover:border-night lg:col-span-2",
    iconBox: "border-night/25 text-night",
    metric: "text-red border-night/20",
    desc: "text-navy",
    rule: "bg-red",
  },
  {
    surface:
      "bg-ice/88 text-night border-navy/15 hover:border-red lg:col-span-2",
    iconBox: "border-navy/25 text-night",
    metric: "text-royal border-navy/20",
    desc: "text-navy",
    rule: "bg-royal",
  },
  {
    surface:
      "bg-navy/88 text-white border-sky/25 hover:border-electric lg:col-span-2",
    iconBox: "border-sky/30 text-sky",
    metric: "text-electric border-sky/25",
    desc: "text-ice",
    rule: "bg-electric",
  },
] as const;

/**
 * Independent Track Record // Recent Events section.
 * Showcases all 5 events with distinct solid-colour treatments (/88 translucency),
 * prominent metrics, and a single unified GSAP ScrollTrigger entrance.
 */
export function TrackRecordSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const header = el.querySelector("[data-tr-header]");
    const cards = el.querySelectorAll("[data-tr-card]");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      cards.forEach((c) => c.setAttribute("data-card-ready", "true"));
      return;
    }

    const ctx = gsap.context(() => {
      let entered = false;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          once: true,
          onEnter: () => {
            entered = true;
          },
        },
      });

      if (header) {
        tl.fromTo(
          header,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform",
            onComplete: () => {
              cards.forEach((c) => c.setAttribute("data-card-ready", "true"));
            },
          },
          "-=0.35"
        );
      }

      ScrollTrigger.create({
        trigger: el,
        start: "top 84%",
        end: "bottom 10%",
        onLeave: () => {
          if (entered && cards.length) {
            gsap.to(cards, { opacity: 0.45, duration: 0.35, overwrite: "auto" });
          }
        },
        onEnterBack: () => {
          if (entered && cards.length) {
            gsap.to(cards, { opacity: 1, duration: 0.3, overwrite: "auto" });
          }
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="track-record"
      className="relative px-4 py-24 sm:px-6 lg:px-10 lg:py-28"
    >
      {/* Chapter Divider */}
      <div className="mx-auto mb-8 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 bg-red" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-ice">
              TRACK RECORD {"//"} RECENT EVENTS
            </span>
          </div>
          <div className="relative h-[1px] flex-1 bg-white/15">
            <span className="absolute left-0 top-0 h-[2px] w-16 bg-red" />
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl">
        {/* Independent Section Header */}
        <div
          data-tr-header
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-yellow">
              TRACK RECORD
            </p>
            <SplitHeadline
              text="The lab doesn't just talk."
              className="mt-2 font-display text-4xl font-black uppercase italic leading-[0.92] text-white sm:text-6xl"
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky">
            05 DELIVERED FLAGSHIPS
          </span>
        </div>

        {/* 5 Distinct Solid-Colour Event Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-6">
          {recentEvents.map((ev, idx) => {
            const Icon = eventIcons[ev.icon];
            const theme = CARD_THEMES[idx] ?? CARD_THEMES[4];
            const isTopRow = idx < 2;

            return (
              <article
                key={ev.name}
                data-tr-card
                className={`card-text-outline card-surface group clip-corner-sm flex flex-col justify-between border p-7 backdrop-blur-[3px] ${isTopRow ? "min-h-[245px]" : "min-h-[225px]"
                  } ${theme.surface}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${theme.iconBox}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] opacity-85">
                        EV // 0{idx + 1}
                      </span>
                    </div>

                    <span
                      data-tr-metric
                      className={`border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] tabular-nums ${theme.metric}`}
                    >
                      {ev.metric}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display font-black uppercase italic leading-none ${isTopRow
                      ? "text-3xl sm:text-4xl"
                      : "text-2xl sm:text-3xl"
                      }`}
                  >
                    {ev.name}
                  </h3>
                </div>

                <div className="mt-5 pt-3">
                  <div className="relative h-[1px] w-full bg-current/15">
                    <span
                      className={`absolute left-0 top-0 h-[2px] w-12 transition-all duration-300 group-hover:w-20 ${theme.rule}`}
                    />
                  </div>
                  <p
                    className={`mt-3 font-sans text-xs leading-relaxed sm:text-sm ${theme.desc}`}
                  >
                    {ev.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
