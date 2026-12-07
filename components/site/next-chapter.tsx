import { ArrowDown, ArrowUpRight, Gamepad2, Laugh, Music2, Timer } from "lucide-react";
import { eventFacts, pillars } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const icons = {
  timer: Timer,
  music: Music2,
  gamepad: Gamepad2,
  laugh: Laugh,
};

export function NextChapter() {
  return (
    <section id="event" className="relative overflow-hidden border-b border-white/10 bg-panel py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid-fine opacity-[0.1]" />
      <Spotlight className="-right-40 top-0" color="rgba(225,6,0,0.16)" />
      <Spotlight className="-left-40 bottom-0" color="rgba(30,91,255,0.14)" delay={1.3} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            kicker="The next chapter"
            title={
              <>
                Innovance <span className="text-wec-red">5.0</span>
              </>
            }
            description="IoT Lab's flagship event returns for its fifth edition with a two-day hackathon, a DJ night, a Game Dev event or guest speaker, and a comedy close."
          />
          <Reveal delay={0.1} className="shrink-0">
            <a
              href="#packages"
              className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-wec-yellow hover:text-wec-yellow"
            >
              View partnership options
              <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = icons[pillar.icon];
            return (
              <Reveal key={pillar.title} delay={index * 0.07}>
                <SpotlightCard className="flex h-full min-h-[210px] flex-col justify-between p-5 transition-colors hover:border-white/25 sm:p-6">
                  <div className="flex items-start justify-between">
                    <span
                      className="grid h-11 w-11 place-items-center border"
                      style={{
                        color: pillar.accent,
                        borderColor: `${pillar.accent}55`,
                        backgroundColor: `${pillar.accent}12`,
                      }}
                    >
                      <Icon size={19} />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-white/20">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-2xl font-black uppercase italic leading-none text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {pillar.description}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden border border-white/10">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-wec-red p-6 sm:p-8">
                <div className="absolute inset-0 bg-grid opacity-15" />
                <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
                  <span>Save the dates</span>
                  <span>Edition 05</span>
                </div>
                <div className="relative">
                  <p className="font-display text-7xl font-black italic leading-[0.8] text-white sm:text-8xl">
                    9 &amp; 10
                  </p>
                  <p className="mt-2 font-display text-3xl font-black uppercase italic leading-none text-white sm:text-4xl">
                    January 2027
                  </p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                    KIIT University, Bhubaneswar
                  </p>
                </div>
                <a
                  href="#programme"
                  className="relative inline-flex min-h-11 w-fit items-center gap-2 border border-white/40 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-wec-red"
                >
                  See the programme
                  <ArrowDown size={14} />
                </a>
              </div>

              <div className="grid gap-px bg-white/10 sm:grid-cols-2">
                {eventFacts.map((fact) => (
                  <div key={fact.label} className="flex flex-col justify-between gap-6 bg-carbon/90 p-5 sm:p-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/55">
                      {fact.label}
                    </p>
                    <p className="font-display text-2xl font-bold uppercase italic leading-tight text-white">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
