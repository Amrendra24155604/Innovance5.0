import { CalendarCheck, Clock3 } from "lucide-react";
import { hackathonRounds, programmeDays, programmeNote } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";

export function Programme() {
  return (
    <section
      id="programme"
      className="relative overflow-hidden border-b border-white/10 bg-[#070b13] py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-grid-fine opacity-[0.12]" />
      <Spotlight className="-left-40 top-0" color="rgba(225,6,0,0.14)" />
      <Spotlight className="-right-40 bottom-0" color="rgba(30,91,255,0.14)" delay={1.4} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03 / B"
            kicker="The two-day programme"
            title={
              <>
                Two days. <span className="text-wec-red">One stage.</span>
              </>
            }
            description="The dates are locked. The run of show is taking shape around a hackathon, a DJ night, a Game Dev event or guest speaker, and a comedy close."
          />
          <Reveal delay={0.1} className="shrink-0">
            <div className="flex items-center gap-3 border-l-2 border-wec-yellow pl-4">
              <CalendarCheck size={18} className="shrink-0 text-wec-yellow" />
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/55">
                9–10 January 2027
                <br />
                <span className="text-white/40">Run of show provisional</span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {programmeDays.map((day, index) => (
            <Reveal key={day.day} delay={index * 0.1} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-white/25 sm:p-7">
                <span
                  className="mb-5 block h-1 w-full"
                  style={{ backgroundColor: day.accent }}
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
                      style={{ color: day.accent }}
                    >
                      {day.day}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
                      {day.weekday} · {day.date}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="font-display text-6xl font-black italic leading-none text-white/10 sm:text-7xl"
                    style={{ WebkitTextStroke: `1px ${day.accent}44` }}
                  >
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-5 font-display text-2xl font-bold uppercase italic leading-tight text-white">
                  {day.summary}
                </p>

                <div className="mt-6 border-t border-white/10">
                  {day.blocks.map((block) => (
                    <div
                      key={block.title}
                      className="grid grid-cols-[76px_1fr] gap-4 border-b border-white/8 py-4 last:border-b-0 sm:grid-cols-[96px_1fr]"
                    >
                      <p className="pt-0.5 font-mono text-[10px] font-bold uppercase leading-relaxed tracking-[0.08em]" style={{ color: day.accent }}>
                        {block.time}
                      </p>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-xl font-bold uppercase italic leading-none text-white/85">
                            {block.title}
                          </h3>
                          {block.tag ? (
                            <span className="border border-white/15 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/45">
                              {block.tag}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                          {block.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {day.footer ? (
                  <p className="mt-auto border-t border-white/10 pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/40">
                    {day.footer}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 overflow-hidden border border-white/10">
            <div className="flex flex-col gap-3 border-b border-white/10 bg-white/[0.025] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-wec-yellow">
                  Hackathon format
                </p>
                <p className="mt-1 font-display text-2xl font-bold uppercase italic leading-tight text-white">
                  Two on-ground rounds + one online final
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                <Clock3 size={13} className="text-wec-red" />
                12:00–18:30 · 30-min break
              </span>
            </div>

            <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {hackathonRounds.map((round, index) => (
                <div key={round.round} className="bg-carbon/90 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className="font-mono text-[9px] font-bold uppercase tracking-[0.18em]"
                      style={{
                        color: ["#E10600", "#FFD400", "#1E5BFF", "#F3F5FA"][index],
                      }}
                    >
                      {round.round}
                    </p>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
                      {round.mode}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-3xl font-black italic leading-none text-white">
                    {round.time}
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
                    {round.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-4 flex items-start gap-3 border border-white/10 bg-white/[0.025] p-4">
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center border border-wec-yellow/40 bg-wec-yellow/10 text-wec-yellow">
              <Clock3 size={13} />
            </span>
            <p className="text-sm leading-relaxed text-white/55">{programmeNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
