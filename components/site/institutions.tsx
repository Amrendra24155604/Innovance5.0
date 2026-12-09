import { Check } from "lucide-react";
import { kiit, kiss } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";
import { StatGrid } from "./stat-grid";

function InstitutionBlock({
  data,
  align,
  accent,
}: {
  data: typeof kiit | typeof kiss;
  align: "left" | "right";
  accent: string;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <Reveal className={align === "right" ? "lg:order-2" : undefined}>
        <div className="flex items-center gap-3">
          <span className="h-2 w-2" style={{ backgroundColor: accent }} />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-white/45">
            {data.fullName}
          </span>
        </div>
        <h3 className="mt-4 font-display text-7xl font-black uppercase italic leading-none text-white sm:text-8xl">
          {data.name}
        </h3>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">{data.intro}</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {data.credentials.map((credential) => (
            <li
              key={credential}
              className="flex items-start gap-2 border border-white/10 bg-white/[0.025] px-3 py-2.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-white/55"
            >
              <Check size={12} className="mt-0.5 shrink-0" style={{ color: accent }} />
              {credential}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.12} className={align === "right" ? "lg:order-1" : undefined}>
        <StatGrid stats={data.stats} />
      </Reveal>
    </div>
  );
}

export function Institutions() {
  return (
    <section id="kiit" className="relative overflow-hidden border-b border-white/10 bg-carbon py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-[0.1]" />
      <Spotlight className="-left-40 top-1/4" color="rgba(244,58,47,0.18)" />
      <Spotlight className="-right-40 bottom-0" color="rgba(47,99,255,0.2)" delay={1.4} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          kicker="The institutions"
          title={
            <>
              Education with a <span className="text-wec-red">social purpose</span>
            </>
          }
          description="Innovance is hosted at KIIT — and backed by the same ecosystem that built KISS. Together they represent a world-class model of education and social responsibility."
        />

        <div className="mt-14 space-y-16 sm:space-y-24">
          <InstitutionBlock data={kiit} align="left" accent="#f43a2f" />
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <InstitutionBlock data={kiss} align="right" accent="#2f63ff" />
        </div>

        <Reveal delay={0.1}>
          <div className="relative mt-16 overflow-hidden border border-white/10 bg-panel p-6 sm:mt-24 sm:p-10">
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-wec-red via-wec-blue to-wec-yellow" />
            <p className="max-w-4xl font-display text-3xl font-bold uppercase italic leading-[1.05] text-white sm:text-4xl lg:text-5xl">
              “Together, KIIT and KISS represent a world-class model of education and social
              responsibility — the ecosystem that makes Innovance possible.”
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
              The KIIT · KISS ecosystem
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
