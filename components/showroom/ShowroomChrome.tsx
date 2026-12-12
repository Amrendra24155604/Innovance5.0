"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/lib/site";
import { useStoryScroll } from "@/components/story/LenisProvider";
import { PersistentIntroBar } from "./PersistentIntroBar";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { id: "opening", num: "01", label: "Opening" },
  { id: "identity", num: "02", label: "Identity" },
  { id: "legacy", num: "03", label: "Legacy" },
  { id: "performance", num: "04", label: "Lineup" },
  { id: "technology", num: "05", label: "IoT Lab" },
  { id: "prizes", num: "06", label: "Partners" },
  { id: "contact", num: "07", label: "Contact" },
] as const;

export function ShowroomChrome() {
  const { activeSection, scrollToSection, scrollToY } = useStoryScroll();
  const progressBarRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const preloaderBarRef = useRef<HTMLDivElement>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      if (preloaderRef.current) preloaderRef.current.style.display = "none";
      return;
    }

    const ctx = gsap.context(() => {
      if (preloaderBarRef.current && preloaderRef.current) {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => setPreloaderDone(true),
        });
        tl.fromTo(
          preloaderBarRef.current,
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 0.65 }
        ).to(
          preloaderRef.current,
          { yPercent: -100, duration: 0.65, ease: "power4.inOut" },
          "+=0.08"
        );
      }

      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {!preloaderDone && (
        <div
          ref={preloaderRef}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night px-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.36em] text-yellow">
            {site.org}
          </span>
          <p className="mt-3 font-display text-5xl font-black uppercase italic tracking-tight text-white sm:text-6xl">
            {site.name} <span className="text-red">{site.edition}</span>
          </p>
          <div className="mt-6 h-[3px] w-48 overflow-hidden bg-navy">
            <div
              ref={preloaderBarRef}
              className="h-full w-full origin-left scale-x-0 bg-yellow"
            />
          </div>
        </div>
      )}

      {/* Top Scroll Progress Bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-navy">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-yellow"
        />
      </div>

      {/* Persistent intro branding & SKIP INTRO -> REGISTER button */}
      <PersistentIntroBar />

      {/* Desktop Section Rail */}
      <nav
        aria-label="Page sections"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {SECTIONS.map((sec, idx) => {
          const isActive = activeSection === idx + 1;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() =>
                sec.id === "opening"
                  ? scrollToY(0, { duration: 1.25 })
                  : scrollToSection(sec.id)
              }
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity ${isActive
                  ? "text-yellow opacity-100"
                  : "text-ice/60 opacity-0 group-hover:opacity-100"
                  }`}
              >
                {sec.num} · {sec.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${isActive
                  ? "w-7 bg-yellow"
                  : "w-3 bg-white/30 group-hover:w-5 group-hover:bg-red"
                  }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
