"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { useStoryScroll } from "./LenisProvider";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: "opening", num: "01", label: "Opening" },
  { id: "identity", num: "02", label: "Identity" },
  { id: "machine", num: "03", label: "Machine" },
  { id: "engineering", num: "04", label: "Engineering" },
  { id: "performance", num: "05", label: "Performance" },
  { id: "technology", num: "06", label: "Technology" },
  { id: "showcase", num: "07", label: "Experience" },
  { id: "conclusion", num: "08", label: "Conclusion" },
] as const;

export function StoryChrome() {
  const { activeSection, scrollToSection } = useStoryScroll();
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
          { scaleX: 1, duration: 0.75 }
        ).to(
          preloaderRef.current,
          { yPercent: -100, duration: 0.75, ease: "power4.inOut" },
          "+=0.1"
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
      {/* Opening Preloader Curtain */}
      {!preloaderDone && (
        <div
          ref={preloaderRef}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night px-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.38em] text-sky">
            {site.org}
          </p>
          <p className="mt-3 font-display text-5xl font-black uppercase italic tracking-tight text-white sm:text-6xl">
            {site.name} <span className="text-electric">{site.edition}</span>
          </p>
          <div className="mt-6 h-[2px] w-48 overflow-hidden bg-navy">
            <div
              ref={preloaderBarRef}
              className="bg-electric-glow h-full w-full origin-left scale-x-0"
            />
          </div>
        </div>
      )}

      {/* Top Scroll Progress Line */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-navy/60">
        <div
          ref={progressBarRef}
          className="bg-electric-glow h-full w-full origin-left scale-x-0"
        />
      </div>

      {/* Minimal Cinematic Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-sky/15 bg-night/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection("opening")}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="inline-block h-2 w-2 bg-red" />
            <span className="font-display text-xl font-black uppercase italic tracking-wide text-white">
              {site.name} <span className="text-electric">{site.edition}</span>
            </span>
          </button>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-sky md:inline">
              CH {String(activeSection).padStart(2, "0")} / 08
            </span>

            <Link
              href="/kiit"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-ice/80 transition-colors hover:text-white"
            >
              KIIT
            </Link>
            <Link
              href="/motorsport"
              className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ice/80 transition-colors hover:text-sky sm:inline"
            >
              3D Showroom
            </Link>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("conclusion")}
              className="clip-corner-sm inline-flex items-center gap-1.5 bg-electric px-3.5 py-1.5 font-display text-xs font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors hover:bg-royal"
            >
              Partner <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Desktop Chapter Rail */}
      <nav
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {CHAPTERS.map((ch, idx) => {
          const isActive = activeSection === idx + 1;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity ${
                  isActive
                    ? "text-yellow opacity-100"
                    : "text-ice/50 opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.num} · {ch.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-yellow"
                    : "w-3 bg-sky/35 group-hover:w-5 group-hover:bg-electric"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
