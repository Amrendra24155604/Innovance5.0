import { CalendarCheck, Clock3, MapPin } from "lucide-react";
import { hackathonRounds, programmeDays, programmeNote } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

const roundAccents = ["#f43a2f", "#ffc93c", "#2f63ff"];

export function Programme() {
  return (
    <section
      id="programme"
      className="relative overflow-hidden border-b border-navy/10 bg-cream py-20 text-navy sm:py-28"
    >
      <div className="absolute inset-0 paper-grain opacity-70" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-wec-blue" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-red">
                05
              </span>
              <span className="h-px w-10 bg-wec-red" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-navy/55">
                The programme
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Two days,
              <br />
              <span className="text-wec-red">mapped.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 border-l-2 border-wec-red pl-4">
              <CalendarCheck size={18} className="shrink-0 text-wec-red" />
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-navy/65">
                9–10 January 2027
                <br />
                <span className="text-navy/45">Run of show provisional</span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {programmeDays.map((day, index) => (
            <Reveal key={day.day} delay={index * 0.1} className="h-full">
              <div
                className="group relative flex h-full flex-col bg-paper shadow-[8px_8px_0_rgba(6,20,47,0.08)]"
                style={{ borderTop: `6px solid ${day.accent}` }}
              >
                <div className="relative overflow-hidden border-b border-navy/12 p-5 sm:p-6">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-7 font-display text-[7rem] font-black italic leading-none text-navy/8 sm:text-[8rem]"
                    style={{ WebkitTextStroke: `1.5px ${day.accent}55` }}
                  >
                    0{index + 1}
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <p
                        className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
                        style={{ color: day.accent }}
                      >
                        {day.day}
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-navy/50">
                        {day.weekday} · {day.date}
                      </p>
                    </div>
                    <p className="mt-3 max-w-[22ch] font-display text-3xl font-black uppercase italic leading-[0.92]">
                      {day.summary}
                    </p>
                    <p className="mt-3 flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-navy/55">
                      <MapPin size={12} className="shrink-0" style={{ color: day.accent }} />
                      {day.venue}
                    </p>
                  </div>
                </div>

                <div className="flex-1">
                  {day.blocks.map((block) => (
                    <div
                      key={`${block.time}-${block.title}`}
                      className="grid grid-cols-[62px_1fr] gap-3 border-b border-navy/10 px-5 py-3.5 last:border-b-0 sm:px-6"
                    >
                      <p
                        className="pt-0.5 font-mono text-[11px] font-bold leading-relaxed tracking-[0.02em]"
                        style={{ color: day.accent }}
                      >
                        {block.time}
                      </p>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold uppercase italic leading-tight text-navy">
                          {block.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-navy/65">
                          {block.description}
                        </p>
                        {block.tag || block.venue ? (
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {block.tag ? (
                              <span className="border border-navy/15 bg-navy/[0.035] px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-navy/55">
                                {block.tag}
                              </span>
                            ) : null}
                            {block.venue ? (
                              <span
                                className="border px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.1em]"
                                style={{
                                  borderColor: `${day.accent}55`,
                                  color: day.accent,
                                }}
                              >
                                {block.venue}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>

                {day.footer ? (
                  <p className="border-t border-navy/12 px-5 py-3 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-navy/45 sm:px-6">
                    {day.footer}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 overflow-hidden bg-navy text-white">
            <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
                  The hackathon
                </p>
                <p className="mt-1 font-display text-2xl font-bold uppercase italic leading-tight">
                  Two on-ground rounds, one weekend
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/65">
                <Clock3 size={13} className="text-wec-red" />
                11:00 — 17:15 · Campus 17
              </span>
            </div>

            <div className="grid gap-px bg-white/10 sm:grid-cols-3">
              {hackathonRounds.map((round, index) => (
                <div key={round.round} className="bg-navy p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className="font-mono text-[9px] font-bold uppercase tracking-[0.18em]"
                      style={{ color: roundAccents[index] }}
                    >
                      {round.round}
                    </p>
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/40">
                      {round.mode}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-3xl font-black italic leading-none text-white">
                    {round.time}
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    {round.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-4 flex items-start gap-3 border-2 border-navy/15 bg-wec-yellow/50 p-4">
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center bg-navy text-wec-yellow">
              <Clock3 size={13} />
            </span>
            <p className="text-sm leading-relaxed text-navy/75">{programmeNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
