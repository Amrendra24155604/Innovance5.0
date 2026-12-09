import { Code2, GitBranch, Globe2, Lightbulb, Shield } from "lucide-react";
import { labNumbers, recentEvents } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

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
      className="relative overflow-hidden border-b border-white/10 bg-navy py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.1]" />
      <div className="pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-wec-blue/20 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-yellow">
                07
              </span>
              <span className="h-px w-10 bg-wec-yellow" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                Track record
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              The lab doesn&apos;t
              <br />
              just <span className="text-wec-yellow">talk.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs border-l-2 border-wec-blue pl-4 text-sm leading-relaxed text-white/65">
              20+ events, hundreds of registrations and rooms that fill up. This is the
              proof behind the pitch.
            </p>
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
                <article
                  className={`group flex h-full flex-col justify-between border border-white/12 bg-white/[0.035] p-5 transition-colors hover:border-white/30 sm:p-6 ${
                    event.featured ? "min-h-[200px]" : "min-h-[170px]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="grid h-10 w-10 place-items-center border"
                      style={{
                        color: event.accent,
                        borderColor: `${event.accent}55`,
                        backgroundColor: `${event.accent}14`,
                      }}
                    >
                      <Icon size={17} />
                    </span>
                    <span
                      className="border px-2 py-1 text-right font-mono text-[9px] font-bold uppercase tracking-[0.12em]"
                      style={{
                        color: event.accent,
                        borderColor: `${event.accent}55`,
                        backgroundColor: `${event.accent}12`,
                      }}
                    >
                      {event.metric}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3
                      className={
                        event.featured
                          ? "font-display text-4xl font-black uppercase italic leading-none sm:text-5xl"
                          : "font-display text-2xl font-black uppercase italic leading-none"
                      }
                    >
                      {event.name}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/55">
                      {event.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 border border-white/10">
            <div className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
              {labNumbers.map((item, index) => (
                <div key={item.label} className="relative px-5 py-4">
                  <span
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      backgroundColor: ["#f43a2f", "#2f63ff", "#ffc93c", "#f6f1e6"][index],
                    }}
                  />
                  <p className="font-display text-3xl font-black italic leading-none sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45">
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
