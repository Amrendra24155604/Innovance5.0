import { ArrowUpRight, Award, Check, Gavel, Mic, Phone } from "lucide-react";
import { experience, guest, objectives } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-navy/10 bg-wec-yellow py-20 text-navy sm:py-28"
    >
      <div className="absolute inset-0 paper-grain opacity-60" />
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-wec-red/15 blur-[70px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-wec-red" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-red">
                06
              </span>
              <span className="h-px w-10 bg-wec-red" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-navy/55">
                {experience.kicker}
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Leave with
              <br />
              <span className="text-wec-red">proof.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm border-l-2 border-wec-red pl-4 text-sm leading-relaxed text-navy/75">
              {experience.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden bg-navy p-6 text-cream sm:p-8">
              <div className="absolute inset-0 bg-halftone opacity-10" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-wec-yellow">
                    {experience.prize.label}
                  </span>
                  <Award size={22} className="text-wec-yellow" />
                </div>
                <p className="mt-5 font-display text-[clamp(4rem,8vw,7rem)] font-black italic leading-none tracking-[-0.04em] text-wec-yellow">
                  {experience.prize.value}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
                  {experience.prize.note}
                </p>

                <div className="mt-8 border-t border-white/15 pt-4">
                  <p className="flex items-start gap-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-cream/65">
                    <Gavel size={13} className="mt-0.5 shrink-0 text-wec-red" />
                    {experience.judging}
                  </p>
                </div>

                <a
                  href="#programme"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 border border-white/25 px-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:border-wec-yellow hover:text-wec-yellow"
                >
                  See prize distribution
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {experience.rewards.map((reward, index) => (
              <Reveal key={reward.title} delay={0.06 + index * 0.06}>
                <div className="flex h-full flex-col justify-between border-2 border-navy/15 bg-cream p-5">
                  <span className="grid h-8 w-8 place-items-center bg-wec-red text-white">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <div className="mt-6">
                    <h3 className="font-display text-2xl font-black uppercase italic leading-none">
                      {reward.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/65">{reward.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 border-t-2 border-navy/20 pt-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h3 className="font-display text-3xl font-black uppercase italic leading-none sm:text-4xl">
                Built to move careers.
              </h3>
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-navy/45">
                Five things the weekend is designed to give you
              </span>
            </div>
            <div className="mt-6 grid gap-px bg-navy/15 sm:grid-cols-2 lg:grid-cols-5">
              {objectives.map((objective, index) => (
                <div key={objective.title} className="flex flex-col bg-wec-yellow p-4">
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-wec-red">
                    0{index + 1}
                  </span>
                  <h4 className="mt-3 font-display text-xl font-bold uppercase italic leading-tight text-navy">
                    {objective.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-navy/65">
                    {objective.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-8 grid gap-5 bg-navy p-6 text-cream sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-wec-red text-white">
                <Mic size={20} />
              </span>
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-wec-yellow">
                  {guest.note}
                </p>
                <p className="mt-1 font-display text-3xl font-black uppercase italic leading-none sm:text-4xl">
                  {guest.name}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/65">
                  {guest.role}
                </p>
              </div>
            </div>

            <div className="border-t border-white/15 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-cream/45">
                Management
              </p>
              <a
                href={guest.managerHref}
                className="mt-1.5 inline-flex min-h-10 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-cream transition-colors hover:text-wec-yellow"
              >
                <Phone size={12} className="text-wec-yellow" />
                {guest.manager} · {guest.managerPhone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
