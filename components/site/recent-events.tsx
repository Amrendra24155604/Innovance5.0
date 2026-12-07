import { Code2, GitBranch, Globe2, Lightbulb, Shield } from "lucide-react";
import { labNumbers, recentEvents } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const icons = {
  code: Code2,
  shield: Shield,
  lightbulb: Lightbulb,
  globe: Globe2,
  git: GitBranch,
};

export function RecentEvents() {
  return (
    <section
      id="track-record"
      className="relative overflow-hidden border-b border-white/10 bg-carbon py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.1]" />
      <Spotlight className="-left-40 top-1/4" color="rgba(30,91,255,0.14)" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03 / C"
            kicker="Track record"
            title={
              <>
                Highlights from <span className="text-wec-blue">20+ events</span>
              </>
            }
            description="The lab ships. These are the rooms, the leaderboards and the registrations that prove it."
          />
          <Reveal delay={0.1} className="shrink-0">
            <div className="flex items-center gap-3 border-l-2 border-wec-blue pl-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-white/50">
              <span>
                Campus-wide
                <br />
                Student-run
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recentEvents.map((event, index) => {
            const Icon = icons[event.icon];
            return (
              <Reveal
                key={event.name}
                delay={index * 0.06}
                className={event.featured ? "md:col-span-2" : undefined}
              >
                <SpotlightCard
                  className={
                    event.featured
                      ? "flex h-full min-h-[260px] flex-col justify-between p-6 transition-colors hover:border-white/25 sm:p-8"
                      : "flex h-full min-h-[230px] flex-col justify-between p-5 transition-colors hover:border-white/25 sm:p-6"
                  }
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="grid h-10 w-10 place-items-center border"
                      style={{
                        color: event.accent,
                        borderColor: `${event.accent}55`,
                        backgroundColor: `${event.accent}12`,
                      }}
                    >
                      <Icon size={17} />
                    </span>
                    <span
                      className="border px-2 py-1 text-right font-mono text-[9px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        color: event.accent,
                        borderColor: `${event.accent}55`,
                        backgroundColor: `${event.accent}0f`,
                      }}
                    >
                      {event.metric}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3
                      className={
                        event.featured
                          ? "font-display text-4xl font-black uppercase italic leading-none text-white sm:text-5xl"
                          : "font-display text-2xl font-black uppercase italic leading-none text-white"
                      }
                    >
                      {event.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">
                      {event.description}
                    </p>
                  </div>

                  <span
                    className="mt-6 block h-px w-full"
                    style={{
                      background: `linear-gradient(90deg, ${event.accent}, transparent)`,
                    }}
                  />
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 border border-white/10 bg-black/30">
            <div className="border-b border-white/10 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.24em] text-white/55">
              Lab in numbers
            </div>
            <div className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
              {labNumbers.map((item, index) => (
                <div key={item.label} className="relative px-5 py-5">
                  <span
                    className="absolute inset-x-0 top-0 h-px"
                    style={{
                      backgroundColor: ["#E10600", "#1E5BFF", "#FFD400", "#F3F5FA"][index],
                    }}
                  />
                  <p className="font-display text-3xl font-black italic leading-none text-white sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
