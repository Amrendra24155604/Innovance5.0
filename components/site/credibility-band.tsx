import { ArrowUpRight } from "lucide-react";
import { credibility } from "@/lib/site";

const accents = ["#f43a2f", "#ffc93c", "#2f63ff", "#f6f1e6"];

function formatStat(stat: (typeof credibility)[number]) {
  if (stat.count !== undefined) {
    return `${stat.count.toLocaleString("en-IN")}${stat.suffix ?? ""}`;
  }
  return stat.value;
}

export function CredibilityBand() {
  return (
    <section aria-label="Innovance at a glance" className="border-b border-white/10 bg-navy">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {credibility.map((stat, index) => (
          <div
            key={stat.label}
            className="group relative border-b border-white/10 px-5 py-6 last:border-b-0 sm:px-7 lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <span
              className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.25] transition-transform duration-500 group-hover:scale-x-100"
              style={{ backgroundColor: accents[index] }}
            />
            <p className="font-display text-4xl font-black italic leading-none text-white sm:text-5xl">
              {formatStat(stat)}
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-white/55">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <a
        href="/kiit"
        className="group mx-auto flex max-w-7xl items-center justify-between gap-4 border-t border-white/10 px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-wec-yellow sm:px-7"
      >
        <span>Hosted by KIIT · the institutions behind Innovance</span>
        <ArrowUpRight
          size={13}
          className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </section>
  );
}
