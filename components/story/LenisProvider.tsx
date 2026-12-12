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
    let cachedStarts: number[] = [];

    const measureSections = () => {
      const scrollY = window.scrollY;
      cachedStarts = sectionEls.map(
        (el) => el.getBoundingClientRect().top + scrollY
      );
    };

    const updateStoryProgress = () => {
      if (sectionEls.length < 2) return;
      if (cachedStarts.length !== sectionEls.length) {
        measureSections();
      }

      const scrollY = window.scrollY;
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
      activeSection,
      scrollToSection,
      scrollToY,
      subscribeScroll,
    }),
    [activeSection, scrollToSection, scrollToY, subscribeScroll]
  );

  return (
    <ScrollContext.Provider value={contextValue}>
      {children}
    </ScrollContext.Provider>
  );
}
