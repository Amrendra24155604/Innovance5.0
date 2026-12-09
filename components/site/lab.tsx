import { ArrowUpRight, CircuitBoard } from "lucide-react";
import { lab } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Spotlight } from "@/components/ui/spotlight";
import { StatGrid } from "./stat-grid";

export function Lab() {
  return (
    <section
      id="lab"
      className="relative overflow-hidden border-b border-white/10 bg-navy py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.12]" />
      <Spotlight className="-right-40 top-0" color="rgba(47,99,255,0.28)" />
      <Spotlight className="-left-40 bottom-0" color="rgba(244,58,47,0.16)" delay={1.3} />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-24 select-none font-display text-[16rem] font-black italic leading-none text-white/[0.04]"
      >
        LAB
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-yellow">
                02
              </span>
              <span className="h-px w-10 bg-wec-yellow" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                The lab
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Built by students.
              <br />
              <span className="text-wec-yellow">Backed by KIIT.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">{lab.intro}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-3 sm:grid-cols-2">
              {lab.founders.map((person) => (
                <div
                  key={person.name}
                  className="border border-white/12 bg-white/[0.045] p-4"
                >
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wec-yellow/80">
                    {person.role}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold uppercase italic leading-none text-white">
                    {person.name}
                  </p>
                </div>
              ))}
              <div className="flex items-center gap-3 border border-white/12 bg-wec-blue/20 p-4 sm:col-span-2">
                <CircuitBoard size={18} className="shrink-0 text-wec-yellow" />
                <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/75">
                  {lab.established} · {lab.affiliation}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <StatGrid stats={lab.stats} animate={false} className="lg:grid-cols-4" />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-white/15 pb-3">
              <h3 className="font-display text-3xl font-black uppercase italic leading-none text-white">
                Tech
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-wec-red">
                06 domains
              </span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {lab.techDomains.map((domain) => (
                <li key={domain.name}>
                  <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white/75 transition-colors hover:border-wec-red/60 hover:text-white">
                    <span className="text-wec-red">{domain.number}</span>
                    {domain.name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-end justify-between gap-4 border-b border-white/15 pb-3">
              <h3 className="font-display text-3xl font-black uppercase italic leading-none text-white">
                Non-tech
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-wec-blue">
                05 domains
              </span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {lab.nonTechDomains.map((domain) => (
                <li key={domain.name}>
                  <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white/75 transition-colors hover:border-wec-blue/70 hover:text-white">
                    <span className="text-wec-blue">{domain.number}</span>
                    {domain.name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-2xl font-bold uppercase italic leading-tight text-white/80 sm:text-3xl">
              11 domains. One lab. No spectators.
            </p>
            <a
              href="/kiit"
              className="inline-flex min-h-11 w-fit items-center gap-2 border border-white/25 px-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-wec-yellow hover:text-wec-yellow"
            >
              The KIIT ecosystem
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
