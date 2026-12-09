import { ArrowUpRight, Gamepad2, Laugh, Music2, Ticket, Timer } from "lucide-react";
import { pillars, site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

const icons = {
  timer: Timer,
  music: Music2,
  gamepad: Gamepad2,
  laugh: Laugh,
};

const cardStyles = [
  { bg: "bg-wec-red", fg: "text-white", muted: "text-white/75", ring: "border-white/25" },
  { bg: "bg-wec-yellow", fg: "text-navy", muted: "text-navy/70", ring: "border-navy/20" },
  { bg: "bg-wec-blue", fg: "text-white", muted: "text-white/75", ring: "border-white/25" },
  { bg: "bg-cream", fg: "text-navy", muted: "text-navy/70", ring: "border-navy/20" },
];

export function NextChapter() {
  return (
    <section
      id="event"
      className="relative overflow-hidden border-b border-white/10 bg-navy py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-grid-fine opacity-[0.12]" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-wec-blue/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-wec-red/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-yellow">
                04
              </span>
              <span className="h-px w-10 bg-wec-yellow" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                The lineup
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Four reasons
              <br />
              to <span className="text-wec-yellow">be there.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs border-l-2 border-wec-red pl-4 text-sm leading-relaxed text-white/65">
              Two days. Four acts. One campus. Everything below is included with a{" "}
              <span className="font-bold text-white">₹259 pass</span>.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = icons[pillar.icon];
            const style = cardStyles[index % cardStyles.length];
            return (
              <Reveal key={pillar.title} delay={index * 0.07} className="h-full">
                <article
                  className={`group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden p-6 sm:min-h-[250px] sm:p-7 ${style.bg} ${style.fg}`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-3 -top-6 select-none font-display text-[7rem] font-black italic leading-none opacity-15 sm:text-[8.5rem]"
                  >
                    0{index + 1}
                  </span>

                  <div className="relative flex items-start justify-between gap-4">
                    <span className={`grid h-11 w-11 place-items-center border ${style.ring}`}>
                      <Icon size={19} />
                    </span>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] opacity-70">
                      0{index + 1} / 04
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <h3 className="font-display text-3xl font-black uppercase italic leading-[0.9] sm:text-4xl">
                      {pillar.title}
                    </h3>
                    <p className={`mt-2 max-w-sm text-sm leading-relaxed ${style.muted}`}>
                      {pillar.description}
                    </p>
                    <p className="mt-4 flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] opacity-75">
                      <span className="h-1.5 w-1.5 bg-current" />
                      {pillar.venue}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-6 flex flex-col gap-4 border border-white/15 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Ticket size={18} className="shrink-0 text-wec-yellow" />
              <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-white/65">
                {site.dateShort} · {site.venueShort} · Passes ₹259
              </p>
            </div>
            <a
              href="#experience"
              className="inline-flex min-h-11 w-fit items-center gap-2 bg-wec-yellow px-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-white"
            >
              What you take home
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
