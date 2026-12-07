import { ArrowUpRight } from "lucide-react";
import { sponsorProof, sponsorReasons } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";

export function WhySponsor() {
  return (
    <section id="why" className="relative overflow-hidden border-b border-white/10 bg-panel py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />
      <Spotlight className="-right-40 top-1/3" color="rgba(225,6,0,0.16)" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            index="04"
            kicker="Why partner"
            title={
              <>
                What Innovance <span className="text-wec-yellow">offers</span>
              </>
            }
            description="Innovance is not a logo on a banner. It is a room full of builders, a campus-wide audience and a track record you can point to."
          />

          <Reveal delay={0.15}>
            <div className="mt-8 grid grid-cols-2 gap-px border border-white/10 bg-white/10">
              {sponsorProof.map((proof) => (
                <div key={proof.label} className="bg-carbon/85 p-4">
                  <p className="font-display text-3xl font-black italic leading-none text-white sm:text-4xl">
                    {proof.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                    {proof.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-wec-yellow hover:text-wec-yellow"
            >
              Contact the team
              <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div>
          {sponsorReasons.map((reason, index) => (
            <Reveal key={reason.number} delay={index * 0.06}>
              <div className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-white/10 py-6 transition-colors first:border-t sm:gap-6 sm:py-7">
                <span className="font-display text-4xl font-black italic leading-none text-white/15 transition-colors group-hover:text-wec-red sm:text-5xl">
                  {reason.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-black uppercase italic leading-none text-white/85 transition-colors group-hover:text-white sm:text-3xl">
                    {reason.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/50">
                    {reason.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="mt-1 shrink-0 text-white/15 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wec-yellow"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
