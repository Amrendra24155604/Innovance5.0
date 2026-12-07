import { ArrowUpRight, CircuitBoard, Code2, Cpu, PenTool, Megaphone, Shield } from "lucide-react";
import { lab } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";
import { StatGrid } from "./stat-grid";

const techIcons = [Cpu, CircuitBoard, Code2, Code2, Shield, Code2];

export function Lab() {
  return (
    <section id="lab" className="relative overflow-hidden border-b border-white/10 bg-panel py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />
      <Spotlight className="-right-40 top-10" color="rgba(30,91,255,0.16)" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <SectionHeading
            index="01 / C"
            kicker="The lab"
            title={
              <>
                The people behind the <span className="text-wec-blue">event</span>
              </>
            }
            description={lab.intro}
          />
          <Reveal delay={0.12}>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Code2, label: "Ship real apps" },
                { icon: Cpu, label: "Wire real hardware" },
                { icon: Megaphone, label: "Run campus events" },
                { icon: PenTool, label: "Design the story" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 border border-white/10 bg-white/[0.025] px-3 py-3 font-mono text-[9px] uppercase leading-tight tracking-[0.1em] text-white/55"
                >
                  <item.icon size={14} className="shrink-0 text-wec-yellow" />
                  {item.label}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
            <span className="h-1.5 w-1.5 bg-wec-red" />
            Established 2016 · Centre of Excellence, School of Computer Engineering
          </div>
          <StatGrid stats={lab.stats} className="lg:grid-cols-4" />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <h3 className="font-display text-2xl font-black uppercase italic text-white sm:text-3xl">
                Tech domains
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-wec-red">
                06
              </span>
            </div>
            <ul>
              {lab.techDomains.map((domain, index) => {
                const Icon = techIcons[index];
                return (
                  <li
                    key={domain.name}
                    className="group flex items-start gap-4 border-b border-white/8 py-4 transition-colors hover:border-wec-red/40"
                  >
                    <span className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-wec-red">
                      {domain.number}
                    </span>
                    <Icon size={16} className="mt-0.5 shrink-0 text-white/45 transition-colors group-hover:text-wec-red" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl font-bold uppercase italic leading-none text-white/85 transition-colors group-hover:text-white">
                        {domain.name}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/50">{domain.detail}</p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="mt-1 shrink-0 text-white/15 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wec-yellow"
                    />
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <h3 className="font-display text-2xl font-black uppercase italic text-white sm:text-3xl">
                Non-tech domains
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-wec-blue">
                05
              </span>
            </div>
            <ul>
              {lab.nonTechDomains.map((domain) => (
                <li
                  key={domain.name}
                  className="group flex items-start gap-4 border-b border-white/8 py-4 transition-colors hover:border-wec-blue/40"
                >
                  <span className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-wec-blue">
                    {domain.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl font-bold uppercase italic leading-none text-white/85 transition-colors group-hover:text-white">
                      {domain.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/50">{domain.detail}</p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="mt-1 shrink-0 text-white/15 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wec-yellow"
                  />
                </li>
              ))}
            </ul>

            <div className="mt-6 border border-white/10 bg-white/[0.025] p-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/45">
              <span className="text-wec-yellow">11 domains</span> · one multidisciplinary lab
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
