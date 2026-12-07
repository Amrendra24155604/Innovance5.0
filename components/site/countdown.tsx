"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

const pad = (value: number) => String(value).padStart(2, "0");

export function Countdown({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const target = new Date(site.startsAt).getTime();

    function tick() {
      const diff = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff / 3_600_000) % 24),
        minutes: Math.floor((diff / 60_000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "Days", value: time?.days },
    { label: "Hrs", value: time?.hours },
    { label: "Min", value: time?.minutes },
    { label: "Sec", value: time?.seconds },
  ];

  return (
    <div
      className="flex items-stretch gap-1.5 sm:gap-2"
      role="timer"
      aria-label="Time until Innovance 5.0 begins"
    >
      {cells.map((cell, index) => (
        <div key={cell.label} className="flex items-stretch gap-1.5 sm:gap-2">
          <div
            className={cn(
              "relative border border-white/12 bg-white/[0.035] px-2.5 py-2 backdrop-blur-sm",
              compact ? "min-w-14" : "min-w-14 sm:min-w-16",
            )}
          >
            <span
              className={cn(
                "block font-mono font-bold tabular-nums leading-none text-white",
                compact ? "text-xl" : "text-2xl sm:text-3xl",
              )}
            >
              {cell.value === undefined ? "--" : pad(cell.value)}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              {cell.label}
            </span>
            <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-wec-red/70 to-transparent" />
          </div>
          {index < cells.length - 1 ? (
            <span aria-hidden className="self-center font-mono text-sm text-white/25">
              :
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
