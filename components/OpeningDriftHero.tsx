"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { useOptionalStoryScroll } from "@/components/story/LenisProvider";

const OpeningDriftScene = dynamic(() => import("./OpeningDriftScene"), {
  ssr: false,
});

interface EditorialStage {
  id: string;
  indexLabel: string;
  navLabel: string;
  targetProgress: number;
  align: "left" | "right";
  eyebrow: string;
  headlineLines: readonly [string, string];
  highlightSecondLine?: boolean;
  tagline?: string;
  description: string;
  specs: string;
  ctaLabel?: string;
}

const EDITORIAL_STAGES: readonly EditorialStage[] = [
  {
    id: "grid",
    indexLabel: "01 / 04",
    navLabel: "01 GRID",
    targetProgress: 0.0,
    align: "left",
    eyebrow: "01 // JAN 9-10, 2027 • KIIT UNIVERSITY",
    headlineLines: ["INNOVANCE", "5.0"],
    highlightSecondLine: true,
    tagline: "WHERE IDEAS ACCELERATE",
    description:
      "IoT Lab's flagship two-day tech arena for 900+ builders: daytime hackathon, game dev sprint, AI sessions, EDM Night & Social Night.",
    specs: "KIIT CAMPUS • 2-DAY ARENA • 900+ BUILDERS",
  },
  {
    id: "hackathon",
    indexLabel: "02 / 04",
    navLabel: "02 HACKATHON",
    targetProgress: 0.27,
    align: "right",
    eyebrow: "02 // DAY 01 • CAMPUS 17 AUDITORIUM",
    headlineLines: ["INNOVATIVE", "HACKATHON"],
    description:
      "Two high-intensity build rounds across AI/ML, Web, App, IoT, and Cybersecurity competing for a ₹30,000 prize pool before EDM Night.",
    specs: "DAY 1: 11:00 AM - 5:15 PM • TEAM-BASED • ₹30K PRIZES",
  },
  {
    id: "sprint",
    indexLabel: "03 / 04",
    navLabel: "03 GAME DEV & AI",
    targetProgress: 0.55,
    align: "left",
    eyebrow: "03 // DAY 02 • HALLS C-011-013",
    headlineLines: ["GAME DEV", "& AI SPRINT"],
    description:
      "Hands-on AI workflows, game development sprints, and industry career sessions leading into Prize Distribution & Social Night at Campus 6.",
    specs: "DAY 2: 10:30 AM - 2:00 PM • TEAM-BASED • CAMPUS 6 FINALE",
  },
  {
    id: "finale",
    indexLabel: "04 / 04",
    navLabel: "04 FINALE",
    targetProgress: 0.8,
    align: "left",
    eyebrow: "04 // 4 VENUES • 2 FULL DAYS",
    headlineLines: ["WHERE IDEAS", "ACCELERATE"],
    description:
      "9 & 10 January 2027 at KIIT University, Bhubaneswar. Continue below into the full interactive 3D showcase, schedule, and event brochure.",
    specs: "CAMPUS 17 • CAMPUS 6 • HALLS C-011-013",
    ctaLabel: "ENTER INNOVANCE 5.0",
  },
] as const;

const SEGMENT_RANGES: readonly [number, number][] = [
  [0.0, 0.27],
  [0.27, 0.55],
  [0.55, 0.8],
  [0.8, 0.86],
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function OpeningDriftHero() {
  const runwayRef = useRef<HTMLElement>(null);
  const runwayBoundsRef = useRef({ top: 0, travel: 1, height: 1 });
  const progressRef = useRef(0);
  const lastStageRef = useRef(0);
  const storyScroll = useOptionalStoryScroll();
  const subscribeScroll = storyScroll?.subscribeScroll;
  const scrollToY = storyScroll?.scrollToY;

  const chromeRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const overallTrackFillRef = useRef<HTMLSpanElement>(null);
  const cursorDotRef = useRef<HTMLSpanElement>(null);
  const segmentFillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeStage, setActiveStage] = useState(0);
  const [inViewport, setInViewport] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFallback, setSceneFallback] = useState(false);
  const [uiInteractive, setUiInteractive] = useState(true);

  const uiInteractiveRef = useRef(true);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleSceneFallback = useCallback(() => {
    setSceneFallback(true);
  }, []);

  const measureRunway = useCallback(() => {
    const runway = runwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const height = runway.offsetHeight;
    runwayBoundsRef.current = {
      top: rect.top + window.scrollY,
      height,
      travel: Math.max(1, height - window.innerHeight),
    };
  }, []);

  const syncFromScroll = useCallback(
    (scrollYOverride?: number) => {
      const runway = runwayRef.current;
      if (!runway) return;

      const { top, travel } = runwayBoundsRef.current;
      const scrollY =
        typeof scrollYOverride === "number" ? scrollYOverride : window.scrollY;
      const p = Math.max(0, Math.min(1, (scrollY - top) / travel));
      progressRef.current = p;

    const nextStage = p < 0.16 ? 0 : p < 0.43 ? 1 : p < 0.69 ? 2 : 3;
    if (nextStage !== lastStageRef.current) {
      lastStageRef.current = nextStage;
      setActiveStage(nextStage);
    }

    // 82-88%: fade out editorial UI, stage rail, CTA, and Skip Intro
    const fadeOpacity = 1 - smoothstep(0.82, 0.88, p);
    const shouldInteract = p < 0.855;
    if (shouldInteract !== uiInteractiveRef.current) {
      uiInteractiveRef.current = shouldInteract;
      if (
        !shouldInteract &&
        document.activeElement instanceof HTMLElement &&
        runway.contains(document.activeElement)
      ) {
        document.activeElement.blur();
      }
      setUiInteractive(shouldInteract);
    }

    if (chromeRef.current) {
      chromeRef.current.style.opacity = String(fadeOpacity);
    }
    if (topBarRef.current) {
      topBarRef.current.style.opacity = String(fadeOpacity);
    }
    if (skipBtnRef.current) {
      skipBtnRef.current.style.opacity = String(fadeOpacity);
    }
    if (railRef.current) {
      railRef.current.style.opacity = String(fadeOpacity);
    }

    // 95-100%: color-matched transition veil only AFTER the 3D ultra-zoom fills screen with the BMW panel
    const veilRaw = Math.max(0, Math.min(1, (p - 0.95) / 0.05));
    const veilEased = easeInOutCubic(veilRaw);
    if (veilRef.current) {
      veilRef.current.style.opacity = String(veilEased);
      veilRef.current.style.transform = reducedMotion
        ? "none"
        : `scale(${1.02 - veilEased * 0.02})`;
    }

    // Progress rail track fill + animated cursor dot (0 -> 86% normalized)
    const railProgress = Math.max(0, Math.min(1, p / 0.86));
    if (overallTrackFillRef.current) {
      overallTrackFillRef.current.style.transform = `scaleX(${railProgress})`;
    }
    if (cursorDotRef.current) {
      cursorDotRef.current.style.left = `${railProgress * 100}%`;
    }

    for (let i = 0; i < SEGMENT_RANGES.length; i++) {
      const bar = segmentFillRefs.current[i];
      if (!bar) continue;
      const [start, end] = SEGMENT_RANGES[i];
      const segFill = Math.max(0, Math.min(1, (p - start) / (end - start)));
      bar.style.transform = `scaleX(${segFill})`;
    }
  }, [reducedMotion]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const runway = runwayRef.current;

    let observer: IntersectionObserver | null = null;
    if (runway) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setInViewport(entry.isIntersecting);
          }
        },
        { threshold: 0, rootMargin: "160px 0px" }
      );
      observer.observe(runway);
    }

    measureRunway();
    syncFromScroll();

    const handleResize = () => {
      measureRunway();
      syncFromScroll();
    };

    const unsubscribeLenis = subscribeScroll?.((scrollY) => {
      syncFromScroll(scrollY);
    });
    const nativeFallback = () => syncFromScroll();
    if (!unsubscribeLenis) {
      window.addEventListener("scroll", nativeFallback, { passive: true });
    }
    window.addEventListener("resize", handleResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (runway && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(runway);
    }

    return () => {
      mq.removeEventListener("change", updateMotion);
      observer?.disconnect();
      resizeObserver?.disconnect();
      unsubscribeLenis?.();
      window.removeEventListener("scroll", nativeFallback);
      window.removeEventListener("resize", handleResize);
    };
  }, [measureRunway, subscribeScroll, syncFromScroll]);

  const scrollToStage = (targetProgress: number) => {
    measureRunway();
    const { top, travel } = runwayBoundsRef.current;
    const targetTop = top + targetProgress * travel;
    if (scrollToY) {
      scrollToY(targetTop, {
        duration: 1.15,
        immediate: reducedMotion,
      });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  const skipToLanding = () => {
    measureRunway();
    const { top, height } = runwayBoundsRef.current;
    const targetTop = top + height;
    if (scrollToY) {
      scrollToY(targetTop, {
        duration: 1.2,
        immediate: reducedMotion,
      });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  const stage = EDITORIAL_STAGES[activeStage] ?? EDITORIAL_STAGES[0];
  const isRight = stage.align === "right";
  const slideX = isRight ? "18px" : "-18px";

  return (
    <section
      ref={runwayRef}
      aria-label="Innovance 5.0 cinematic opening showcase"
      className="relative z-[55] h-[280vh] w-full bg-[#070C20] md:h-[380vh]"
    >
      {/* Scoped animations & chamfer styles isolated to OpeningDriftHero */}
      <style>{`
        .odh-mask-line {
          display: block;
          overflow: hidden;
          padding-bottom: 0.06em;
          margin-bottom: -0.06em;
        }
        .odh-mask-word {
          display: inline-block;
          will-change: transform, opacity;
          animation: odhMaskRise 620ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .odh-fade-slide {
          will-change: transform, opacity;
          animation: odhFadeSlide 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .odh-chamfer {
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
        }
        .odh-shimmer-btn {
          position: relative;
          overflow: hidden;
        }
        .odh-shimmer-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 50%;
          background: linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.34) 50%, transparent 100%);
          transform: translate3d(-170%, 0, 0) skewX(-18deg);
          transition: transform 620ms cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        @media (hover: hover) and (pointer: fine) {
          .odh-shimmer-btn:hover::after {
            transform: translate3d(280%, 0, 0) skewX(-18deg);
          }
        }
        @keyframes odhMaskRise {
          0% {
            opacity: 0;
            transform: translate3d(var(--odh-slide-x, 0px), 104%, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes odhFadeSlide {
          0% {
            opacity: 0;
            transform: translate3d(var(--odh-slide-x, -16px), 10px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .odh-mask-word,
          .odh-fade-slide {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
          .odh-shimmer-btn::after {
            display: none !important;
          }
        }
      `}</style>

      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#070C20]">
        {/* Lightweight immediate CSS motorsport atmosphere / WebGL fallback layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 68% 42%, rgba(30,70,230,0.34) 0%, rgba(10,21,80,0.65) 48%, #070C20 100%)",
          }}
        />

        {/* Isolated Three.js Canvas fading in once BMW & first rendered frame are ready */}
        {!sceneFallback && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ${
              sceneReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <OpeningDriftScene
              progressRef={progressRef}
              active={inViewport}
              reducedMotion={reducedMotion}
              onReady={handleSceneReady}
              onFallback={handleSceneFallback}
            />
          </div>
        )}

        {/* Feathered editorial scrim behind active text column for high contrast */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 hidden transition-opacity duration-500 md:block ${
            isRight ? "opacity-0" : "opacity-100"
          }`}
          style={{
            background:
              "linear-gradient(90deg, rgba(7,12,32,0.88) 0%, rgba(7,12,32,0.68) 33%, rgba(7,12,32,0.24) 53%, rgba(7,12,32,0) 72%), radial-gradient(ellipse 56% 62% at 22% 54%, rgba(7,12,32,0.62) 0%, rgba(7,12,32,0) 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 hidden transition-opacity duration-500 md:block ${
            isRight ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "linear-gradient(270deg, rgba(7,12,32,0.88) 0%, rgba(7,12,32,0.68) 33%, rgba(7,12,32,0.24) 53%, rgba(7,12,32,0) 72%), radial-gradient(ellipse 56% 62% at 78% 54%, rgba(7,12,32,0.62) 0%, rgba(7,12,32,0) 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 md:hidden"
          style={{
            background:
              "linear-gradient(0deg, rgba(7,12,32,0.96) 0%, rgba(7,12,32,0.88) 40%, rgba(7,12,32,0.44) 54%, rgba(7,12,32,0) 66%)",
          }}
        />

        {/* Immediate, understated top-right SKIP INTRO control */}
        <div
          ref={topBarRef}
          className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex max-w-7xl items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 lg:px-10"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-[#E2231A]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#EAF2FF]/85 sm:text-[11px]">
              IOT LAB • KIIT
            </span>
          </div>

          <button
            ref={skipBtnRef}
            type="button"
            onClick={skipToLanding}
            tabIndex={uiInteractive ? 0 : -1}
            aria-hidden={!uiInteractive}
            className={`odh-chamfer inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#070C20]/78 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#EAF2FF] backdrop-blur-sm transition-colors hover:border-[#0096FF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0096FF] sm:text-[11px] ${
              uiInteractive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span>SKIP INTRO</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#FFCD00]" aria-hidden="true" />
          </button>
        </div>

        {/* Main Editorial Stage Layer */}
        <div
          ref={chromeRef}
          inert={!uiInteractive}
          aria-hidden={!uiInteractive}
          className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-7xl items-end px-4 pb-[4.75rem] pt-14 sm:px-6 md:items-center md:pb-24 md:pt-16 lg:px-10"
        >
          <div
            key={stage.id}
            style={{ "--odh-slide-x": slideX } as React.CSSProperties}
            className={`relative w-full max-w-xl md:w-[48%] lg:w-[46%] ${
              isRight ? "md:ml-auto" : "md:mr-auto"
            }`}
          >
            {/* Selective Translucent Number 5 Watermark */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -top-10 -z-10 select-none font-display text-[clamp(7rem,18vw,13rem)] font-black italic leading-none text-white/[0.045] md:-top-16 ${
                isRight ? "right-0" : "-left-3"
              }`}
            >
              5
            </span>

            {/* Eyebrow + Stage Index */}
            <div
              className="odh-fade-slide flex flex-wrap items-center gap-2.5"
              style={{ animationDelay: "0ms" }}
            >
              <span className="h-[2px] w-7 shrink-0 bg-[#E2231A]" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFCD00] tabular-nums sm:text-xs">
                {stage.eyebrow}
              </p>
              <span className="ml-auto hidden border border-white/15 bg-[#0A1550]/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#6EBEFF] tabular-nums sm:inline-block">
                {stage.indexLabel}
              </span>
            </div>

            {/* Oversized Barlow Condensed Bold Italic Display Headline */}
            <h1 className="mt-1.5 font-display text-[clamp(28px,8.2vw,48px)] font-black uppercase italic leading-[0.9] tracking-[-0.02em] text-white md:mt-3 md:text-[clamp(44px,6.8vw,112px)]">
              <span className="odh-mask-line">
                <span className="odh-mask-word" style={{ animationDelay: "60ms" }}>
                  {stage.headlineLines[0]}
                </span>
              </span>
              <span className="odh-mask-line">
                <span
                  className={`odh-mask-word ${
                    stage.highlightSecondLine ? "text-[#E2231A]" : "text-white"
                  }`}
                  style={{ animationDelay: "120ms" }}
                >
                  {stage.headlineLines[1]}
                </span>
              </span>
            </h1>

            {/* Optional Stage 01 Tagline */}
            {stage.tagline && (
              <p
                className="odh-fade-slide mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#6EBEFF] sm:mt-2 sm:text-xs"
                style={{ animationDelay: "150ms" }}
              >
                {stage.tagline}
              </p>
            )}

            {/* Description Copy */}
            <p
              className="odh-fade-slide mt-2 max-w-lg border-l-[3px] border-[#E2231A] pl-3 font-sans text-[13px] font-medium leading-[1.48] text-[#EAF2FF] sm:mt-4 sm:pl-4 sm:text-[15px] sm:leading-[1.55] md:text-[17px]"
              style={{ animationDelay: "190ms" }}
            >
              {stage.description}
            </p>

            {/* Technical Specs Strip */}
            <p
              className="odh-fade-slide mt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#EAF2FF]/90 tabular-nums sm:mt-3.5 sm:text-[11px] sm:tracking-[0.18em]"
              style={{ animationDelay: "240ms" }}
            >
              {stage.specs}
            </p>

            {/* Stage 04 Primary CTA */}
            {stage.ctaLabel && (
              <div
                className="odh-fade-slide mt-3 sm:mt-5"
                style={{ animationDelay: "290ms" }}
              >
                <button
                  type="button"
                  onClick={skipToLanding}
                  tabIndex={uiInteractive ? 0 : -1}
                  className={`odh-chamfer odh-shimmer-btn group inline-flex min-h-[44px] items-center gap-3 bg-[#E2231A] px-5 py-2.5 font-display text-sm font-extrabold uppercase italic tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#1E46E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCD00] sm:px-6 sm:py-3 sm:text-base ${
                    uiInteractive ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <span>{stage.ctaLabel}</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sleek Segmented Bottom Progress Rail */}
        <div
          ref={railRef}
          inert={!uiInteractive}
          aria-hidden={!uiInteractive}
          className={`absolute inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#070C20]/84 backdrop-blur-sm pb-[max(0.35rem,env(safe-area-inset-bottom))] ${
            uiInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-7xl px-3 pt-1.5 sm:px-6 lg:px-10">
            {/* Master Progress Track with Animated Cursor */}
            <div className="relative h-[2px] w-full bg-white/15">
              <span
                ref={overallTrackFillRef}
                className="block h-full w-full origin-left scale-x-0 bg-[#1E46E6]"
              />
              <span
                ref={cursorDotRef}
                aria-hidden="true"
                className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#FFCD00]"
                style={{ left: "0%" }}
              />
            </div>

            <nav
              aria-label="Opening showcase stages"
              className="mt-1 grid grid-cols-4 gap-1 sm:gap-3"
            >
              {EDITORIAL_STAGES.map((item, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToStage(item.targetProgress)}
                    tabIndex={uiInteractive ? 0 : -1}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex min-h-[40px] flex-col justify-center rounded-xs px-1.5 py-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#0096FF] sm:min-h-[44px] sm:px-2 ${
                      isActive
                        ? "text-white"
                        : "text-[#EAF2FF]/70 hover:text-white"
                    }`}
                  >
                    <span
                      className={`truncate font-mono text-[9px] font-bold uppercase tracking-[0.1em] tabular-nums sm:text-[11px] sm:tracking-[0.16em] ${
                        isActive
                          ? "text-[#FFCD00]"
                          : "text-[#EAF2FF]/75 group-hover:text-white"
                      }`}
                    >
                      {item.navLabel}
                    </span>
                    <span className="mt-1 block h-[2px] w-full overflow-hidden bg-white/15">
                      <span
                        ref={(el) => {
                          segmentFillRefs.current[idx] = el;
                        }}
                        className="block h-full w-full origin-left scale-x-0 bg-[#E2231A]"
                      />
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Stage 05 (95-100%) Black Transition Veil */}
        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-40 bg-black will-change-[opacity,transform]"
        />
      </div>
    </section>
  );
}
