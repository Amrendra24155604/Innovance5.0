import { Award, GraduationCap, Landmark, MapPinned } from "lucide-react";
import { founder } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Spotlight } from "@/components/ui/spotlight";

const factIcons = [Landmark, GraduationCap, Award, MapPinned];

export function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden border-b border-white/10 bg-[#070b13] py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid-fine opacity-[0.12]" />
      <Spotlight className="-right-40 top-0" color="rgba(255,212,0,0.12)" />
      <Spotlight className="-left-40 bottom-0" color="rgba(225,6,0,0.14)" delay={1.2} />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden border border-white/10 bg-[#080d16]">
            <div className="absolute inset-0 bg-grid-fine opacity-20" />
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-wec-red via-wec-yellow to-wec-blue" />
            <div className="relative flex flex-col p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/55">
                  Founder profile
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-wec-yellow">
                  01 / B
                </span>
              </div>

              <div className="relative mx-auto my-10 grid h-40 w-40 place-items-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_30%,rgba(225,6,0,0.35),rgba(5,7,13,0.9)_68%)] sm:h-48 sm:w-48">
                <span className="font-display text-7xl font-black italic leading-none text-white sm:text-8xl">
                  AS
                </span>
                <span className="absolute -inset-3 rounded-full border border-wec-red/30" />
                <span className="absolute -inset-7 rounded-full border border-wec-blue/20" />
                <span className="absolute -right-1 top-4 h-2 w-2 rounded-full bg-wec-yellow" />
              </div>

              <div>
                <p className="font-display text-3xl font-black uppercase italic leading-none text-white sm:text-4xl">
                  Dr. Achyuta Samanta
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-wec-yellow">
                  Founder · KIIT, KISS &amp; KIMS
                </p>
                <p className="mt-4 border-l-2 border-wec-red pl-3 text-sm leading-relaxed text-white/55">
                  Born into poverty in rural Odisha and orphaned of his father at four, he went on
                  to build two of India&apos;s most remarkable institutions.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                {[
                  { value: "₹5,000", label: "Seed" },
                  { value: "3", label: "Institutions" },
                  { value: "67", label: "Honours" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="font-display text-2xl font-black italic leading-none text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold tracking-[0.28em] text-wec-yellow">
                01 / B
              </span>
              <span className="h-px w-10 bg-wec-yellow" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-white/55">
                The founder
              </span>
            </div>
            <h2 className="mt-4 font-display text-5xl font-black uppercase italic leading-[0.88] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              The man behind
              <br />
              the <span className="text-wec-yellow">mission</span>
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5">
            {founder.bio.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.08 + index * 0.05}>
                <p className="max-w-2xl text-base leading-relaxed text-white/60">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
                Selected honours
              </p>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {founder.awards.map((award) => (
                  <div key={award.title} className="flex items-start gap-4 py-4">
                    <span className="w-12 shrink-0 font-mono text-[11px] font-bold tracking-[0.14em] text-wec-red">
                      {award.year}
                    </span>
                    <p className="text-sm leading-relaxed text-white/75">{award.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {founder.facts.map((fact, index) => {
                const Icon = factIcons[index];
                return (
                  <div key={fact.label} className="flex items-start gap-3 bg-carbon/85 p-4">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-white/10 bg-white/[0.03] text-wec-yellow">
                      <Icon size={14} />
                    </span>
                    <div>
                      <p className="font-display text-2xl font-black italic leading-none text-white">
                        {fact.value}
                      </p>
                      <p className="mt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-white/50">
                        {fact.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
