"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Single-owner directional card entrance + smooth departure dimming.
 * - Enters once cleanly when entering the viewport (never resets to opacity 0).
 * - Gently dims on leave and restores on reverse scroll without transform conflicts.
 */
export function DirectionalCard({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      el.setAttribute("data-card-ready", "true");
      return;
    }

    const fromX = direction === "left" ? -24 : direction === "right" ? 24 : 0;
    const fromY = direction === "up" ? 20 : 8;

    const ctx = gsap.context(() => {
      let entered = false;

      gsap.fromTo(
        el,
        { x: fromX, y: fromY, autoAlpha: 0 },
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () => {
              entered = true;
            },
          },
          onComplete: () => {
            el.setAttribute("data-card-ready", "true");
          },
        }
      );

      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        end: "bottom 10%",
        onLeave: () => {
          if (entered) gsap.to(el, { opacity: 0.45, duration: 0.35, overwrite: "auto" });
        },
        onEnterBack: () => {
          if (entered) gsap.to(el, { opacity: 1, duration: 0.3, overwrite: "auto" });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [direction, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Single-owner staggered entrance + smooth departure dimming for multi-card grids.
 */
export function StaggeredDeck({
  children,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  direction?: "left" | "right" | "up";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll("[data-deck-item]");
    if (!items.length) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      items.forEach((item) => item.setAttribute("data-card-ready", "true"));
      return;
    }

    const fromX = direction === "left" ? -20 : direction === "right" ? 20 : 0;
    const fromY = direction === "up" ? 22 : 10;

    const ctx = gsap.context(() => {
      let entered = false;

      gsap.fromTo(
        items,
        { x: fromX, y: fromY, autoAlpha: 0 },
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.68,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () => {
              entered = true;
            },
          },
          onComplete: () => {
            items.forEach((item) => item.setAttribute("data-card-ready", "true"));
          },
        }
      );

      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        end: "bottom 10%",
        onLeave: () => {
          if (entered) gsap.to(items, { opacity: 0.45, duration: 0.35, overwrite: "auto" });
        },
        onEnterBack: () => {
          if (entered) gsap.to(items, { opacity: 1, duration: 0.3, overwrite: "auto" });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
