import { ArrowUpRight, Check, Globe2, Hotel, Printer, Shirt } from "lucide-react";
import {
  otherOptions,
  primaryBenefits,
  primaryTiers,
  secondaryBenefits,
  secondaryTiers,
  sponsorProof,
} from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

const otherIcons = {
  globe: Globe2,
  hotel: Hotel,
  printer: Printer,
  shirt: Shirt,
};

function BenefitList({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/65">
          <span
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border"
            style={{ borderColor: `${accent}66`, backgroundColor: `${accent}18`, color: accent }}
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
    <section
      id="packages"
      className="relative overflow-hidden border-b border-white/10 bg-panel py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-halftone opacity-[0.07]" />
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-wec-red/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-wec-blue/25 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-yellow">
                08
              </span>
              <span className="h-px w-10 bg-wec-yellow" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                Partners
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Put your brand
              <br />
              in <span className="text-wec-yellow">the room.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs border-l-2 border-wec-red pl-4 text-sm leading-relaxed text-white/65">
              Not a logo on a banner. A weekend with the students who build, and the audience
              that watches them.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
            {sponsorProof.map((proof, index) => (
              <div key={proof.label} className="bg-panel px-4 py-4">
                <p
                  className="font-display text-3xl font-black italic leading-none sm:text-4xl"
                  style={{ color: ["#f43a2f", "#ffc93c", "#2f63ff", "#f6f1e6"][index] }}
                >
                  {proof.value}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45">
                  {proof.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/15 pb-3">
            <h3 className="font-display text-2xl font-black uppercase italic leading-none sm:text-3xl">
              Primary slabs
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
              Title · Co-presenter · Associate
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {primaryTiers.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.07}>
                <div
                  className="relative flex h-full flex-col bg-cream p-5 text-navy shadow-[8px_8px_0_rgba(2,10,30,0.35)] transition-transform duration-300 hover:-translate-y-1 sm:p-6"
                  style={{ borderTop: `6px solid ${tier.accent}` }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-navy/55">
                      {tier.role}
                    </span>
                    {tier.featured ? (
                      <span className="bg-wec-red px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-white">
                        Most visible
                      </span>
                    ) : null}
                  </div>

                  <h4 className="mt-5 font-display text-5xl font-black uppercase italic leading-none sm:text-6xl">
                    {tier.name}
                  </h4>
                  <p className="mt-4 font-display text-3xl font-black italic leading-none text-wec-red">
                    {tier.price}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70">
                    {tier.description}
                  </p>
                  <div
                    className="mt-5 border-l-2 bg-navy/[0.04] px-3 py-2.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.06em] text-navy/60"
                    style={{ borderColor: tier.accent }}
                  >
                    {tier.example}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-5 border border-white/12 bg-white/[0.03] p-5">
              <p className="mb-4 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wec-yellow">
                Every primary sponsor receives
              </p>
              <BenefitList items={primaryBenefits} accent="#ffc93c" />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/15 pb-3">
              <h3 className="font-display text-2xl font-black uppercase italic leading-none sm:text-3xl">
                Secondary slabs
              </h3>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                Class A–D
              </span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {secondaryTiers.map((tier) => (
                <div
                  key={tier.name}
                  className="relative overflow-hidden border border-white/12 bg-white/[0.035] p-4"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: tier.accent }}
                  />
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                    {tier.name}
                  </p>
                  <p className="mt-2 font-display text-2xl font-black italic leading-none sm:text-3xl">
                    {tier.price}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-white/12 bg-white/[0.03] p-5">
              <p className="mb-4 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wec-blue">
                Class A–D sponsors receive
              </p>
              <BenefitList items={secondaryBenefits} accent="#2f63ff" />
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/15 pb-3">
            <h3 className="font-display text-2xl font-black uppercase italic leading-none sm:text-3xl">
              Other options
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
              Tailored partnerships
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {otherOptions.map((option, index) => {
              const Icon = otherIcons[option.icon];
              return (
                <Reveal key={option.name} delay={index * 0.05}>
                  <div className="flex min-h-[110px] flex-col justify-between border border-white/12 bg-white/[0.035] p-4 transition-colors hover:border-wec-yellow/60">
                    <Icon size={17} className="text-wec-yellow" />
                    <p className="mt-5 font-display text-lg font-bold uppercase italic leading-tight">
                      {option.name}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-4 border-2 border-wec-yellow bg-wec-yellow/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-wec-yellow">
                All figures in INR
              </p>
              <p className="mt-1 font-display text-2xl font-black uppercase italic leading-tight sm:text-3xl">
                For partnership enquiries, talk to the team.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 bg-wec-yellow px-5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-white"
            >
              Contact the team
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
