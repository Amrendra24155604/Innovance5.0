import { ArrowUpRight } from "lucide-react";
import { credibility } from "@/lib/site";
import { CountUp } from "@/components/ui/count-up";

const accents = ["#E10600", "#1E5BFF", "#FFD400", "#F3F5FA"];

export function CredibilityBand() {
  return (
    <section aria-label="Innovance credibility at a glance" className="border-b border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-0 sm:px-6 lg:grid-cols-4 lg:px-8">
        {credibility.map((stat, index) => (
          <div
            key={stat.label}
            className="group relative border-b border-white/10 px-4 py-6 last:border-b-0 sm:px-6 lg:border-b-0"
          >
            <span
              className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              style={{ backgroundColor: accents[index] }}
            />
            <p className="font-display text-4xl font-black italic leading-none text-white sm:text-5xl">
              {stat.count !== undefined ? (
                <CountUp value={stat.count} suffix={stat.suffix} />
              ) : (
                stat.value
              )}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <a
          href="/kiit"
          className="group mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-wec-yellow sm:px-6 lg:px-8"
        >
          <span>The institutions behind Innovance: KIIT &amp; KISS</span>
          <ArrowUpRight
            size={13}
            className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </section>
  );
}
