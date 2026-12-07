import { ArrowUpRight, GraduationCap, Users } from "lucide-react";
import { innovanceFacts, site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";

export function AboutInnovance() {
  return (
    <section
      id="innovance"
      className="relative overflow-hidden border-b border-white/10 bg-panel py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />
      <Spotlight className="-right-40 top-0" color="rgba(225,6,0,0.14)" />
      <Spotlight className="-left-40 bottom-0" color="rgba(30,91,255,0.12)" delay={1.4} />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:px-8">
        <div>
          <SectionHeading
            index="01"
            kicker="About Innovance"
            title={
              <>
                A student-run stage for <span className="text-wec-red">what comes next</span>
              </>
            }
            description="Innovance is the flagship event of IoT Lab, KIIT — a student-run technology festival where builders, designers, speakers and performers share one campus stage."
          />

          <div className="mt-6 space-y-5">
            <Reveal delay={0.08}>
              <p className="max-w-2xl text-base leading-relaxed text-white/60">
                Now in its fifth edition, Innovance has grown from a multi-domain campus fest
                into a two-day programme built around a hackathon, a DJ night, a Game Dev event
                or guest speaker, and a comedy close. Edition 5.0 runs {site.dates} at{" "}
                {site.venue}.
              </p>
            </Reveal>
            <Reveal delay={0.13}>
              <p className="max-w-2xl text-base leading-relaxed text-white/60">
                It is built by students, hosted by KIIT and open to the wider campus — a place
                for people who ship, perform and think in public.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#legacy"
                className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-wec-yellow hover:text-wec-yellow"
              >
                Read the legacy
                <ArrowUpRight size={14} />
              </a>
              <a
                href="#programme"
                className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-wec-blue hover:text-wec-blue"
              >
                See the programme
                <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="relative overflow-hidden border border-white/10 bg-[#080d16]/85">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-wec-red via-wec-yellow to-wec-blue" />
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
                At a glance
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                Edition 05
              </span>
            </div>

            <div className="grid grid-cols-2 gap-px bg-white/10">
              {innovanceFacts.map((fact) => (
                <div key={fact.label} className="bg-[#080d16] p-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                    {fact.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-black uppercase italic leading-tight text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-white/10 p-5">
              <div className="flex items-start gap-3">
                <GraduationCap size={16} className="mt-0.5 shrink-0 text-wec-red" />
                <p className="text-sm leading-relaxed text-white/55">
                  Organised by IoT Lab, School of Computer Engineering.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Users size={16} className="mt-0.5 shrink-0 text-wec-blue" />
                <p className="text-sm leading-relaxed text-white/55">
                  Built for 40,000+ students across the KIIT campus.
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 bg-white/[0.025] px-5 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
              Built by students · Hosted by KIIT
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
