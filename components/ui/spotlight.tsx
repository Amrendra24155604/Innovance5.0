"use client";

import { cn } from "@/lib/utils";

export function Spotlight({
  className,
  color = "rgba(226,35,26,0.12)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute h-64 w-64 rounded-full opacity-20",
        className,
      )}
      style={{ backgroundColor: color }}
    />
  );
}
