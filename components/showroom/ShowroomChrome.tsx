"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { useStoryScroll } from "@/components/story/LenisProvider";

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

      {/* Minimal Motorsport Navigation */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/12 bg-[rgba(7,12,32,0.88)] backdrop-blur-[12px]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection("opening")}
            className="flex items-center gap-2 text-left focus:outline-none sm:gap-2.5"
          >
            <span className="inline-block h-2.5 w-2.5 bg-red" />
            <span className="font-display text-lg font-black uppercase italic tracking-wide text-white sm:text-xl">
              {site.name} <span className="text-yellow">{site.edition}</span>
            </span>
          </button>

          <div className="flex items-center gap-2.5 sm:gap-6">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ice md:inline-flex">
              <span className="text-yellow">
                {String(activeSection).padStart(2, "0")}
              </span>
              <span className="text-sky">/ 07</span>
            </span>

            <Link
              href="/kiit"
              className="px-1.5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ice transition-colors hover:text-yellow sm:p-0"
            >
              KIIT
            </Link>
            <Link
              href="/bmw-preview"
              className="hidden font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ice transition-colors hover:text-electric sm:inline"
            >
              3D Preview
            </Link>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("contact")}
              className="clip-corner-sm inline-flex items-center gap-1.5 bg-red px-3.5 py-1.5 font-display text-xs font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors hover:bg-electric"
            >
              Partner <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </header>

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
              onClick={() => scrollToSection(sec.id)}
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
