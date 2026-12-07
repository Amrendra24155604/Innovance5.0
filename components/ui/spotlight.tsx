"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function Spotlight({
  className,
  color = "rgba(225,6,0,0.35)",
  delay = 0,
}: {
  className?: string;
  color?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute h-[34rem] w-[44rem] rounded-full blur-[110px]",
        className,
      )}
      style={{ background: `radial-gradient(closest-side, ${color}, transparent 72%)` }}
      animate={reduce ? undefined : { opacity: [0.35, 0.7, 0.35], scale: [1, 1.08, 1] }}
      transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}
