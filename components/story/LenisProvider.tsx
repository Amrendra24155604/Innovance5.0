"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollProgressRef: MutableRefObject<number>;
  introProgressRef: MutableRefObject<number>;
  introTransitionRef: MutableRefObject<number>;
  introSceneReady: boolean;
  setIntroSceneReady: (ready: boolean) => void;
  activeSection: number;
  scrollToSection: (id: string) => void;
  scrollToY: (
    targetY: number,
    options?: { duration?: number; immediate?: boolean }
  ) => void;
  subscribeScroll: (cb: (scrollY: number) => void) => () => void;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function useOptionalStoryScroll() {
  return useContext(ScrollContext);
}

export function useStoryScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) {
    throw new Error("useStoryScroll must be used inside LenisProvider");
  }
  return ctx;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const scrollProgressRef = useRef(0);
  const introProgressRef = useRef(0);
  const introTransitionRef = useRef(0);
  const [introSceneReady, setIntroSceneReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollListenersRef = useRef<Set<(scrollY: number) => void>>(new Set());
  const [activeSection, setActiveSection] = useState(1);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let nativeScrollFallback: (() => void) | null = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        autoRaf: false,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", (instance: Lenis) => {
        ScrollTrigger.update();
        const y = instance.scroll;
        scrollListenersRef.current.forEach((cb) => cb(y));
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    } else {
      nativeScrollFallback = () => {
        const y = window.scrollY;
        scrollListenersRef.current.forEach((cb) => cb(y));
      };
      window.addEventListener("scroll", nativeScrollFallback, { passive: true });
    }

    const sectionEls = gsap.utils.toArray<HTMLElement>("[data-story-chapter]");
    const introRunwayEl = document.getElementById("opening-runway");
    const transitionEl = document.getElementById("intro-transition");
    let cachedStarts: number[] = [];
    let introStart = 0;
    let introTravel = 1;
    let transitionStart = 0;
    let transitionEnd = 1;

    const measureSections = () => {
      const scrollY = window.scrollY;
      cachedStarts = sectionEls.map(
        (el) => el.getBoundingClientRect().top + scrollY
      );
      if (introRunwayEl) {
        const iRect = introRunwayEl.getBoundingClientRect();
        introStart = iRect.top + scrollY;
        introTravel = Math.max(1, introRunwayEl.offsetHeight - window.innerHeight);
      }
      if (transitionEl) {
        const rect = transitionEl.getBoundingClientRect();
        // Start as the sticky intro begins clearing so the full pullback and
        // nose-orbit camera transition flows continuously into CH 02 with a
        // compact, responsive scroll distance and zero dead gap.
        transitionStart = Math.max(0, rect.top + scrollY - window.innerHeight * 0.65);
        transitionEnd =
          cachedStarts.length > 0
            ? Math.max(transitionStart + 1, cachedStarts[0])
            : Math.max(transitionStart + 1, rect.bottom + scrollY);
      }
    };

    const updateStoryProgress = () => {
      const scrollY = window.scrollY;
      if (introRunwayEl) {
        introProgressRef.current = Math.min(
          1,
          Math.max(0, (scrollY - introStart) / introTravel)
        );
      } else {
        introProgressRef.current = 1;
      }

      if (transitionEl) {
        introTransitionRef.current = Math.min(
          1,
          Math.max(0, (scrollY - transitionStart) / (transitionEnd - transitionStart))
        );
      } else {
        introTransitionRef.current = 1;
      }

      if (sectionEls.length < 2) return;
      if (cachedStarts.length !== sectionEls.length) {
        measureSections();
      }

      if (scrollY <= cachedStarts[0]) {
        scrollProgressRef.current = 0;
        return;
      }

      let index = cachedStarts.length - 1;
      for (let i = 0; i < cachedStarts.length - 1; i++) {
        if (scrollY < cachedStarts[i + 1]) {
          index = i;
          break;
        }
      }

      if (index === cachedStarts.length - 1) {
        scrollProgressRef.current = 1;
        return;
      }

      const span = Math.max(1, cachedStarts[index + 1] - cachedStarts[index]);
      const localProgress = Math.min(
        1,
        Math.max(0, (scrollY - cachedStarts[index]) / span)
      );
      scrollProgressRef.current =
        (index + localProgress) / (cachedStarts.length - 1);
    };

    measureSections();

    const masterTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: updateStoryProgress,
      onRefresh: () => {
        measureSections();
        updateStoryProgress();
      },
    });

    const sectionTriggers = sectionEls.map((el) => {
      const idx = Number(el.dataset.storyChapter || "1");
      return ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => setActiveSection(idx),
        onEnterBack: () => setActiveSection(idx),
      });
    });

    let active = true;
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    window.addEventListener("resize", onLoad);
    if (document.fonts !== undefined) {
      void document.fonts.ready
        .then(() => {
          if (active) ScrollTrigger.refresh();
        })
        .catch(() => {
          // Non-fatal: scroll triggers remain active without font reload refresh.
        });
    }

    return () => {
      active = false;
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onLoad);
      if (nativeScrollFallback) {
        window.removeEventListener("scroll", nativeScrollFallback);
      }
      masterTrigger.kill();
      sectionTriggers.forEach((st) => st.kill());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const scrollToY = useCallback(
    (
      targetY: number,
      options?: { duration?: number; immediate?: boolean }
    ) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, {
          duration: options?.duration ?? 1.15,
          immediate: options?.immediate ?? false,
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: options?.immediate ? "auto" : "smooth",
        });
      }
    },
    []
  );

  const subscribeScroll = useCallback((cb: (scrollY: number) => void) => {
    scrollListenersRef.current.add(cb);
    return () => {
      scrollListenersRef.current.delete(cb);
    };
  }, []);

  const contextValue = useMemo<ScrollContextValue>(
    () => ({
      scrollProgressRef,
      introProgressRef,
      introTransitionRef,
      introSceneReady,
      setIntroSceneReady,
      activeSection,
      scrollToSection,
      scrollToY,
      subscribeScroll,
    }),
    [activeSection, introSceneReady, scrollToSection, scrollToY, subscribeScroll]
  );

  return (
    <ScrollContext.Provider value={contextValue}>
      {children}
    </ScrollContext.Provider>
  );
}
