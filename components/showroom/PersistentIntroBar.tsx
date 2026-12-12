"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useStoryScroll } from "@/components/story/LenisProvider";

const CHAMFER_STYLE = {
  clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
} as const;

/**
 * Persistent fixed overlay extending the intro's exact top-left branding
 * (`IOT LAB • KIIT`) and top-right control (`SKIP INTRO` -> `REGISTER`)
 * across the entire website without introducing a global navbar.
 */
export function PersistentIntroBar() {
  const { introProgressRef, subscribeScroll, scrollToSection, scrollToY } =
    useStoryScroll();
  const [isPastIntro, setIsPastIntro] = useState(false);

  useEffect(() => {
    const sync = () => {
      const next = introProgressRef.current >= 0.855;
      setIsPastIntro((prev) => (prev === next ? prev : next));
    };

    sync();
    const unsub = subscribeScroll(sync);
    return () => {
      unsub();
    };
  }, [introProgressRef, subscribeScroll]);

  const handleAction = useCallback(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isPastIntro) {
      const runway = document.getElementById("opening-runway");
      if (runway) {
        const rect = runway.getBoundingClientRect();
        const targetTop = rect.top + window.scrollY + runway.offsetHeight;
        scrollToY(targetTop, {
          duration: 1.2,
          immediate: reduceMotion,
        });
        return;
      }
    }

    scrollToSection("contact");
  }, [isPastIntro, scrollToSection, scrollToY]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] mx-auto flex max-w-7xl items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 lg:px-10">
      {/* Persistent Top-Left Branding */}
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 bg-[#E2231A]" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#EAF2FF]/85 sm:text-[11px]">
          IOT LAB • KIIT
        </span>
      </div>

      {/* Persistent Top-Right Control: SKIP INTRO -> REGISTER */}
      <button
        type="button"
        onClick={handleAction}
        style={CHAMFER_STYLE}
        aria-label={isPastIntro ? "Register for Innovance 5.0" : "Skip intro"}
        className="pointer-events-auto relative inline-flex min-h-[40px] items-center justify-center overflow-hidden border border-white/20 bg-[#070C20]/78 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#EAF2FF] backdrop-blur-sm transition-colors hover:border-[#0096FF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0096FF] sm:text-[11px]"
      >
        <span className="relative grid items-center justify-items-center">
          <span
            aria-hidden={isPastIntro}
            className={`col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap transition-all duration-300 ease-out ${
              isPastIntro
                ? "-translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            <span>SKIP INTRO</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-[#FFCD00]"
              aria-hidden="true"
            />
          </span>
          <span
            aria-hidden={!isPastIntro}
            className={`col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap transition-all duration-300 ease-out ${
              isPastIntro
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            <span>REGISTER</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#FFCD00]"
              aria-hidden="true"
            />
          </span>
        </span>
      </button>
    </div>
  );
}
