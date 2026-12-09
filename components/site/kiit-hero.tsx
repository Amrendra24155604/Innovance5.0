import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { kiit, kiss, site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Spotlight } from "@/components/ui/spotlight";

const institutionCards = [
  {
    name: kiit.name,
    fullName: kiit.fullName,
    stat: "40,000+",
    label: "students",
    accent: "#f43a2f",
  },
  {
    name: kiss.name,
    fullName: kiss.fullName,
    stat: "80,000",
    label: "learners",
    accent: "#2f63ff",
  },
];

export function KiitHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-carbon">
      <div className="absolute inset-0 -z-20 bg-grid opacity-[0.12]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(244,58,47,0.16),transparent_40%),radial-gradient(circle_at_85%_70%,rgba(47,99,255,0.18),transparent_42%)]" />
      <Spotlight className="-left-52 top-0 -z-10" color="rgba(244,58,47,0.22)" />
      <Spotlight className="-right-40 bottom-0 -z-10" color="rgba(47,99,255,0.24)" delay={1.4} />

      <div className="pointer-events-none absolute right-[-2%] top-[8%] hidden select-none lg:block">
        <span className="text-outline-faint font-display text-[20rem] font-black italic leading-none">
          KIIT
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-wec-yellow"
        >
          <ArrowLeft size={14} />
          Back to Innovance 5.0
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-wec-yellow">
              The institutions behind Innovance
            </p>
            <h1 className="mt-4 font-display text-7xl font-black uppercase italic leading-[0.82] tracking-[-0.02em] text-white sm:text-8xl lg:text-9xl">
              KIIT <span className="text-wec-red">&amp;</span> KISS
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              Innovance is hosted at KIIT and backed by the same ecosystem that built KISS.
              Together they represent a model of education, inclusion and social responsibility
              in Bhubaneswar.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
              <span className="flex items-center gap-2">
                <MapPin size={13} className="text-wec-red" />
                {site.city}
              </span>
              <Link
                href="/#event"
                className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 text-white/70 transition-colors hover:border-wec-yellow hover:text-wec-yellow"
              >
                Explore Innovance 5.0
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid gap-3">
              {institutionCards.map((institution) => (
                <div
                  key={institution.name}
                  className="relative overflow-hidden border border-white/10 bg-white/[0.04] p-5"
                >
                  <span
                    className="absolute inset-y-0 left-0 w-1"
                    style={{ backgroundColor: institution.accent }}
                  />
                  <div className="flex items-start justify-between gap-4 pl-2">
                    <div>
                      <p className="font-display text-3xl font-black uppercase italic leading-none text-white">
                        {institution.name}
                      </p>
                      <p className="mt-2 max-w-[22ch] font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-white/45">
                        {institution.fullName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className="font-display text-3xl font-black italic leading-none"
                        style={{ color: institution.accent }}
                      >
                        {institution.stat}
                      </p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
                        {institution.label}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
