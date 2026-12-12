"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircuitBoard, Users } from "lucide-react";
import { lab } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

const NON_TECH_THEMES = [
  {
    surface: "bg-ice/88 text-night border-navy/15 border-t-4 border-t-red hover:border-red",
    tag: "text-red",
    desc: "text-navy",
    rule: "bg-red",
  },
  {
    surface: "bg-navy/88 text-white border-sky/25 hover:border-electric",
    tag: "text-electric",
    desc: "text-ice",
    rule: "bg-electric",
  },
  {
    surface: "bg-royal/88 text-white border-white/20 hover:border-yellow",
    tag: "text-yellow",
    desc: "text-ice",
    rule: "bg-yellow",
  },
  {
    surface: "bg-yellow/88 text-night border-night/15 hover:border-night",
    tag: "text-red",
    desc: "text-navy",
    rule: "bg-red",
  },
  {
    surface: "bg-night/88 text-white border-sky/25 hover:border-red sm:col-span-2",
    tag: "text-yellow",
    desc: "text-ice",
    rule: "bg-red",
  },
] as const;

/**
 * Dedicated left-aligned section-level composition for:
 * 1. Founding Faculty (2 distinct cards + historical affiliation strip)
 * 2. Non-Tech Domains (5 individual cards underneath)
 * Uses a single GSAP ScrollTrigger timeline per subgroup (`once: true`, `clearProps: "transform"`).
 */
export function FoundingFacultyAndNonTech() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const facultyHeading = el.querySelector("[data-ff-heading]");
    const facultyCards = el.querySelectorAll("[data-ff-card]");
    const facultyHistory = el.querySelector("[data-ff-history]");
    const nonTechGroup = el.querySelector("[data-nt-group]");
    const nonTechHeading = el.querySelector("[data-nt-heading]");
    const nonTechCards = el.querySelectorAll("[data-nt-card]");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      facultyCards.forEach((c) => c.setAttribute("data-card-ready", "true"));
      facultyHistory?.setAttribute("data-card-ready", "true");
      nonTechCards.forEach((c) => c.setAttribute("data-card-ready", "true"));
      return;
    }

    const ctx = gsap.context(() => {
      let facultyEntered = false;

      // Subgroup 1: Founding Faculty single-owner entrance
      const tlFaculty = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          once: true,
          onEnter: () => {
            facultyEntered = true;
          },
        },
      });

      if (facultyHeading) {
        tlFaculty.fromTo(
          facultyHeading,
          { x: -18, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (facultyCards.length) {
        tlFaculty.fromTo(
          facultyCards,
          { x: -22, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
            onComplete: () => {
              facultyCards.forEach((c) => c.setAttribute("data-card-ready", "true"));
            },
          },
          "-=0.3"
        );
      }

      if (facultyHistory) {
        tlFaculty.fromTo(
          facultyHistory,
          { x: -16, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
            onComplete: () => {
              facultyHistory.setAttribute("data-card-ready", "true");
            },
          },
          "-=0.3"
        );
      }

      // Subgroup 2: Non-Tech single-owner entrance + smooth departure dim
      if (nonTechGroup) {
        let ntEntered = false;

        const tlNonTech = gsap.timeline({
          scrollTrigger: {
            trigger: nonTechGroup,
            start: "top 86%",
            once: true,
            onEnter: () => {
              ntEntered = true;
            },
          },
        });

        if (nonTechHeading) {
          tlNonTech.fromTo(
            nonTechHeading,
            { x: -18, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        if (nonTechCards.length) {
          tlNonTech.fromTo(
            nonTechCards,
            { x: -22, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.62,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform",
              onComplete: () => {
                nonTechCards.forEach((c) => c.setAttribute("data-card-ready", "true"));
              },
            },
            "-=0.28"
          );
        }

        ScrollTrigger.create({
          trigger: nonTechGroup,
          start: "top 86%",
          end: "bottom 10%",
          onLeave: () => {
            if (ntEntered && nonTechCards.length) {
              gsap.to(nonTechCards, {
                opacity: 0.45,
                duration: 0.35,
                overwrite: "auto",
              });
            }
            if (facultyEntered && facultyCards.length) {
              gsap.to(facultyCards, {
                opacity: 0.45,
                duration: 0.35,
                overwrite: "auto",
              });
            }
          },
          onEnterBack: () => {
            if (ntEntered && nonTechCards.length) {
              gsap.to(nonTechCards, {
                opacity: 1,
                duration: 0.3,
                overwrite: "auto",
              });
            }
            if (facultyEntered && facultyCards.length) {
              gsap.to(facultyCards, {
                opacity: 1,
                duration: 0.3,
                overwrite: "auto",
              });
            }
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mx-auto mt-16 w-full max-w-7xl">
      <div className="mx-auto w-full max-w-2xl space-y-12 lg:mx-0 lg:w-[48%] lg:max-w-none">
        {/* SUBGROUP 1 — FOUNDING FACULTY */}
        <div>
          <div
            data-ff-heading
            className="mb-5 flex items-center justify-between gap-4 border-b border-white/15 pb-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-yellow" />
              <h3 className="font-display text-2xl font-black uppercase italic leading-none text-white sm:text-3xl">
                Founding faculty
              </h3>
            </div>
            <Users className="h-4 w-4 text-sky" />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
            {lab.founders.map((person, idx) => (
              <article
                key={person.name}
                data-ff-card
                className={`card-text-outline card-surface clip-corner-sm flex flex-col justify-between border p-6 backdrop-blur-[3px] ${
                  idx === 0
                    ? "border-sky/25 border-t-4 border-t-red bg-navy/88 hover:border-red"
                    : "border-sky/25 border-t-4 border-t-electric bg-night/88 hover:border-electric"
                }`}
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-yellow">
                  {person.role}
                </p>
                <h4 className="mt-3 font-display text-3xl font-black uppercase italic leading-none text-white">
                  {person.name}
                </h4>
              </article>
            ))}
          </div>

          <div
            data-ff-history
            className="card-text-outline card-surface clip-corner-sm mt-4 flex items-center gap-3 border border-sky/25 bg-night/88 px-5 py-4 backdrop-blur-[3px]"
          >
            <CircuitBoard className="h-4 w-4 shrink-0 text-yellow" />
            <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ice">
              {lab.established} · {lab.affiliation}
            </p>
          </div>
        </div>

        {/* SUBGROUP 2 — NON-TECH DOMAINS */}
        <div data-nt-group>
          <div
            data-nt-heading
            className="mb-5 flex items-center justify-between gap-4 border-b border-white/15 pb-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-electric" />
              <h3 className="font-display text-2xl font-black uppercase italic leading-none text-white sm:text-3xl">
                Non-tech
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky">
              05 DOMAINS
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
            {lab.nonTechDomains.map((d, idx) => {
              const theme = NON_TECH_THEMES[idx] ?? NON_TECH_THEMES[4];
              return (
                <article
                  key={d.number}
                  data-nt-card
                  className={`card-text-outline card-surface group clip-corner-sm flex flex-col justify-between border p-5 backdrop-blur-[3px] sm:p-6 ${theme.surface}`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${theme.tag}`}
                    >
                      NON-TECH {"//"} {d.number}
                    </span>
                    <h4 className="mt-2 font-display text-2xl font-black uppercase italic leading-tight">
                      {d.name}
                    </h4>
                  </div>

                  <div className="mt-4 pt-2">
                    <div className="relative h-[1px] w-full bg-current/15">
                      <span
                        className={`absolute left-0 top-0 h-[2px] w-10 transition-all duration-300 group-hover:w-16 ${theme.rule}`}
                      />
                    </div>
                    <p
                      className={`mt-2.5 font-sans text-xs leading-relaxed ${theme.desc}`}
                    >
                      {d.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
