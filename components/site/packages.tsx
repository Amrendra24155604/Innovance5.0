import { ArrowUpRight, Check, Globe2, Hotel, Printer, Shirt } from "lucide-react";
import {
  otherOptions,
  primaryBenefits,
  primaryTiers,
  secondaryBenefits,
  secondaryTiers,
} from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";
import { TiltCard } from "@/components/ui/tilt-card";

const otherIcons = {
  globe: Globe2,
  hotel: Hotel,
  printer: Printer,
  shirt: Shirt,
};

function BenefitList({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
          <span
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border"
            style={{ borderColor: `${accent}55`, backgroundColor: `${accent}12`, color: accent }}
          >
            <Check size={11} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden border-b border-white/10 bg-carbon py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-[0.1]" />
      <Spotlight className="-left-40 top-0" color="rgba(225,6,0,0.16)" />
      <Spotlight className="-right-40 bottom-0" color="rgba(30,91,255,0.14)" delay={1.4} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          kicker="Partnership options"
          title={
            <>
              Ways to <span className="text-wec-red">partner</span>
            </>
          }
          description="Choose the package that fits your goals. Every partnership is built around visibility, access and a genuine association with the next generation of builders."
        />

        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
            <h3 className="font-display text-2xl font-black uppercase italic text-white sm:text-3xl">
              Primary slabs
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              Title · Co-presenter · Associate
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {primaryTiers.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.08}>
                <TiltCard className="h-full" strength={6}>
                  <div
                    className="relative flex h-full flex-col overflow-hidden border bg-[#080d16]/85 p-5 transition-colors hover:border-white/30 sm:p-6"
                    style={{
                      borderColor: `${tier.accent}55`,
                      backgroundImage: `radial-gradient(circle at 100% 0%, ${tier.accent}14, transparent 46%)`,
                    }}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ backgroundColor: tier.accent }}
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="font-mono text-[9px] font-bold uppercase tracking-[0.2em]"
                        style={{ color: tier.accent }}
                      >
                        Primary slab
                      </span>
                      {tier.featured ? (
                        <span className="border border-wec-yellow/50 bg-wec-yellow/10 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-wec-yellow">
                          Most visible
                        </span>
                      ) : null}
                    </div>

                    <h4 className="mt-5 font-display text-5xl font-black uppercase italic leading-none text-white sm:text-6xl">
                      {tier.name}
                    </h4>
                    <p
                      className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                      style={{ color: tier.accent }}
                    >
                      {tier.role}
                    </p>

                    <p className="mt-5 font-display text-4xl font-black italic leading-none text-white">
                      {tier.price}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{tier.description}</p>

                    <div
                      className="mt-5 border-l-2 bg-white/[0.025] px-3 py-2.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-white/55"
                      style={{ borderColor: tier.accent }}
                    >
                      {tier.example}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-6 border border-white/10 bg-white/[0.025] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-wec-yellow">
                Every primary sponsor receives
              </p>
              <BenefitList items={primaryBenefits} accent="#FFD400" />
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
            <h3 className="font-display text-2xl font-black uppercase italic text-white sm:text-3xl">
              Secondary slabs
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              Class A – D
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {secondaryTiers.map((tier, index) => (
              <Reveal key={tier.name} delay={index * 0.05}>
                <div className="relative overflow-hidden border border-white/10 bg-[#080d16]/85 p-4 transition-colors hover:border-white/25 sm:p-5">
                  <span
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: tier.accent }}
                  />
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
                    {tier.name}
                  </p>
                  <p className="mt-3 font-display text-3xl font-black italic leading-none text-white sm:text-4xl">
                    {tier.price}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-6 border border-white/10 bg-white/[0.025] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-wec-blue">
                Class A–D sponsors receive
              </p>
              <BenefitList items={secondaryBenefits} accent="#1E5BFF" />
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
            <h3 className="font-display text-2xl font-black uppercase italic text-white sm:text-3xl">
              Other partnership options
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              Tailored partnerships
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {otherOptions.map((option, index) => {
              const Icon = otherIcons[option.icon];
              return (
                <Reveal key={option.name} delay={index * 0.05}>
                  <div className="flex min-h-[120px] flex-col justify-between border border-white/10 bg-[#080d16]/85 p-4 transition-colors hover:border-white/25">
                    <Icon size={18} className="text-wec-yellow" />
                    <p className="mt-6 font-display text-xl font-bold uppercase italic leading-tight text-white">
                      {option.name}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-5 border border-wec-red/30 bg-wec-red/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-wec-red">
                All figures in INR
              </p>
              <p className="mt-2 font-display text-3xl font-black uppercase italic leading-tight text-white sm:text-4xl">
                Let&apos;s build Innovance 5.0 together.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-wec-red px-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#ff1a12]"
            >
              Contact the team
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
