import { ArrowUpRight } from "lucide-react";
import { editions, legacyCallout } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function Legacy() {
  return (
    <section
      id="legacy"
      className="relative overflow-hidden border-b border-white/10 bg-wec-blue py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-halftone opacity-15" />
      <div className="absolute inset-x-0 top-0 h-2 bg-wec-yellow" />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-16 left-[-2%] select-none font-display text-[20rem] font-black italic leading-none text-white/10"
      >
        4.0
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-yellow">
                03
              </span>
              <span className="h-px w-10 bg-wec-yellow" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">
                The legacy
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Four editions.
              <br />
              <span className="text-wec-yellow">One direction.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm border-l-2 border-wec-yellow pl-4 text-sm leading-relaxed text-white/75">
              Each edition raised the bar for what a student-run event at KIIT could be. More
              domains, bigger stages, sharper ideas.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-12 grid gap-5 lg:grid-cols-3">
          <span
            aria-hidden
            className="absolute left-0 right-0 top-9 hidden border-t-2 border-dashed border-white/25 lg:block"
          />
          {editions.map((edition, index) => (
            <Reveal key={edition.id} delay={index * 0.08}>
              <div
                className="relative flex h-full flex-col bg-cream p-5 text-navy shadow-[8px_8px_0_rgba(6,20,47,0.28)] transition-transform duration-300 hover:-translate-y-1 sm:p-6"
                style={{ borderTop: `6px solid ${edition.accent}` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-navy/50">
                    Edition
                  </span>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-wec-red">
                    Selected edition
                  </span>
                </div>
                <p
                  className="mt-5 font-display text-7xl font-black italic leading-none tracking-[-0.04em]"
                  style={{ color: edition.accent }}
                >
                  {edition.edition}
                </p>
                <h3 className="mt-3 font-display text-2xl font-black uppercase italic leading-none">
                  {edition.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70">
                  {edition.description}
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-navy/15 pt-4">
                  {edition.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl font-black italic leading-none">
                        {stat.value}
                      </p>
                      <p className="mt-1 font-mono text-[8px] uppercase leading-tight tracking-[0.1em] text-navy/55">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col gap-5 border-2 border-wec-yellow bg-navy/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-wec-yellow">
                {legacyCallout.label}
              </p>
              <p className="mt-2 max-w-3xl font-display text-2xl font-bold uppercase italic leading-tight text-white sm:text-3xl">
                {legacyCallout.quote}
              </p>
            </div>
            <a
              href="#event"
              aria-label="See the Innovance 5.0 lineup"
              className="grid h-12 w-12 shrink-0 place-items-center border border-white/30 text-white transition-colors hover:border-wec-yellow hover:bg-wec-yellow hover:text-navy"
            >
              <ArrowUpRight size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
