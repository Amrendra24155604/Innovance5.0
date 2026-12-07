import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  align = "left",
  className,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="font-mono text-[11px] font-bold tracking-[0.28em] text-wec-red">{index}</span>
        <span className="h-px w-10 bg-wec-red" />
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-white/55">
          {kicker}
        </span>
      </div>
      <h2 className="mt-4 font-display text-5xl font-black uppercase italic leading-[0.88] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
