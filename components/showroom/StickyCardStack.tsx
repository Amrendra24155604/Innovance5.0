"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Progressive scroll-over card stack.
 * - Uses CSS `position: sticky` on desktop/tablet (>=768px) for natural flow & release.
 * - Uses GSAP ScrollTrigger inside `gsap.matchMedia()` so mobile (<768px) scrolls naturally without stacking overlap.
 * - Earlier cards subtly recede (`scale` -> 0.96, `autoAlpha` -> 0.86) as subsequent cards scroll over them.
 */
export function StickyCardStack({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = stackRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        container.querySelectorAll("[data-stack-card]")
      );

      cards.forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.96 + Math.min(index, 4) * 0.006,
          autoAlpha: 0.88,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top 75%",
            end: "top 28%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={stackRef} data-sticky-stack className={`relative ${className}`}>
      {children}
    </div>
  );
}
