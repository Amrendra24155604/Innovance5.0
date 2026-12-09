export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-royal">
      <div className="absolute inset-0 bg-halftone opacity-20" />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-wec-yellow/15 blur-[100px]" />

      <div className="relative flex flex-col items-center">
        <div className="flex gap-3">
          {[0, 1, 2, 3, 4].map((light) => (
            <span
              key={light}
              className="h-4 w-4 animate-lights rounded-full bg-wec-yellow"
              style={{ animationDelay: `${light * 0.22}s` }}
            />
          ))}
        </div>
        <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.38em] text-white/55">
          Loading the fifth edition
        </p>
        <p className="mt-2 font-display text-4xl font-black uppercase italic text-white">
          Innovance <span className="text-wec-yellow">5.0</span>
        </p>
        <div className="mt-6 h-[2px] w-56 overflow-hidden bg-white/15">
          <div className="loadbar h-full w-1/3 bg-wec-yellow" />
        </div>
      </div>
    </div>
  );
}
