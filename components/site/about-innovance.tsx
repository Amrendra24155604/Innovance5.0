import { ArrowDown, ArrowUpRight } from "lucide-react";
import { story } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function AboutInnovance() {
  const [lead, accent] = story.headline.split(". ");

  return (
    <section
      id="innovance"
      className="relative overflow-hidden border-b border-navy/10 bg-cream py-20 text-navy sm:py-28"
    >
      <div className="absolute inset-0 paper-grain opacity-70" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-wec-yellow/50 blur-[2px]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-wec-red" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 bg-halftone-navy opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-red">
              01
            </span>
            <span className="h-px w-10 bg-wec-red" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-navy/55">
              {story.kicker}
            </span>
          </div>

          <h2 className="mt-5 max-w-5xl font-display text-[clamp(2.7rem,6.2vw,5.6rem)] font-black uppercase italic leading-[0.86] tracking-[-0.025em]">
            {lead}.
            <br />
            <span className="bg-[linear-gradient(transparent_58%,#ffc93c_58%)]">{accent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-navy/70 sm:text-lg">
            {story.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-3">
          {story.chapters.map((chapter, index) => (
            <Reveal key={chapter.number} delay={0.08 + index * 0.07}>
              <div className="border-t-2 border-navy/25 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-wec-red">
                    {chapter.number}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-navy/45">
                    {index === 0 ? "Why" : index === 1 ? "Who" : "What"}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-black uppercase italic leading-none">
                  {chapter.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/70">{chapter.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col gap-5 border-t border-navy/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl font-display text-xl font-bold uppercase italic leading-tight text-navy/80 sm:text-2xl">
              Fifth edition. Same promise: leave with something you made.
            </p>
            <a
              href="#legacy"
              className="inline-flex min-h-11 w-fit items-center gap-2 bg-navy px-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-wec-red"
            >
              Read the legacy
              <ArrowDown size={14} />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute right-6 top-24 hidden xl:block">
        <div className="grid h-36 w-36 rotate-12 place-items-center rounded-full bg-wec-red text-center text-cream shadow-[8px_8px_0_#071a3d]">
          <span>
            <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
              Building
            </span>
            <span className="mt-1 block font-display text-3xl font-black italic leading-none">
              Since
            </span>
            <span className="block font-display text-5xl font-black italic leading-none">2016</span>
          </span>
        </div>
      </div>

      <a
        href="#lab"
        aria-label="Continue to the lab"
        className="absolute bottom-6 right-6 hidden h-10 w-10 place-items-center border border-navy/20 text-navy/50 transition-colors hover:border-wec-red hover:text-wec-red sm:grid"
      >
        <ArrowUpRight size={16} />
      </a>
    </section>
  );
}
