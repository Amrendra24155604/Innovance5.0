import { CountUp } from "@/components/ui/count-up";
import type { Stat } from "@/lib/site";
import { cn } from "@/lib/utils";

export function StatGrid({
  stats,
  className,
  compact = false,
  animate = true,
}: {
  stats: Stat[];
  className?: string;
  compact?: boolean;
  animate?: boolean;
}) {
  return (
    <div className={cn("grid grid-cols-2 gap-px border border-white/10 bg-white/10", className)}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={cn(
            "group relative bg-carbon/85 transition-colors hover:bg-panel",
            compact ? "px-4 py-4" : "px-5 py-6 sm:px-6 sm:py-7",
          )}
        >
          <span className="absolute left-0 top-0 h-px w-8 bg-wec-red/70 transition-all duration-500 group-hover:w-full" />
          <p
            className={cn(
              "font-display font-black italic leading-none text-white",
              compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl",
            )}
          >
            {animate && stat.count !== undefined ? (
              <CountUp value={stat.count} suffix={stat.suffix} />
            ) : stat.count !== undefined ? (
              `${stat.count.toLocaleString("en-IN")}${stat.suffix ?? ""}`
            ) : (
              stat.value
            )}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/45">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
