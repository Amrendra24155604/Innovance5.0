import { ArrowUpRight } from "lucide-react";
import { editions, legacyCallout } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";

export function Legacy() {
  return (
    <section id="legacy" className="relative overflow-hidden border-b border-white/10 bg-carbon py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-[0.1]" />
      <Spotlight className="-left-40 top-0" color="rgba(225,6,0,0.14)" />
      <Spotlight className="-right-40 bottom-0" color="rgba(255,212,0,0.1)" delay={1.5} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            kicker="The Innovance legacy"
            title={
              <>
                Three editions. <span className="text-wec-yellow">One direction.</span>
              </>
            }
            description="Each edition raised the bar for what a student-run event at KIIT could be — more domains, bigger stages and sharper ideas."
          />
          <Reveal delay={0.1} className="shrink-0">
            <div className="flex items-center gap-3 border-l-2 border-wec-yellow pl-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-white/50">
              <span>
                Selected editions
                <br />
                1.0 → 4.0
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {editions.map((edition, index) => (
            <Reveal key={edition.id} delay={index * 0.09}>
              <div
                className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#080d16]/80 p-6 transition-colors hover:border-white/25"
                style={{ borderTopColor: `${edition.accent}99` }}
              >
                <span
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: edition.accent }}
                />
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/55">
                    Edition
                  </span>
                  <span
                    className="font-display text-6xl font-black italic leading-none text-white/10 transition-colors group-hover:text-white/20"
                    style={{ WebkitTextStroke: `1px ${edition.accent}55` }}
                  >
                    {edition.edition}
                  </span>
                </div>

                <p
                  className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: edition.accent }}
                >
                  Innovance {edition.edition}
                </p>
                <h3 className="mt-2 font-display text-3xl font-black uppercase italic leading-[0.95] text-white sm:text-4xl">
                  {edition.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/55">
                  {edition.description}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                  {edition.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl font-black italic leading-none text-white">
                        {stat.value}
                      </p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-5 border border-wec-yellow/30 bg-wec-yellow/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
                {legacyCallout.label}
              </p>
              <p className="mt-2 max-w-3xl font-display text-2xl font-bold uppercase italic leading-tight text-white sm:text-3xl">
                {legacyCallout.quote}
              </p>
            </div>
            <a
              href="#event"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-white/20 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-wec-yellow hover:text-wec-yellow"
            >
              See what&apos;s next
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
