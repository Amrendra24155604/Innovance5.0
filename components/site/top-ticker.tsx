import { Marquee } from "@/components/ui/marquee";
import { ticker } from "@/lib/site";

export function TopTicker() {
  return (
    <div className="relative z-50 border-b border-white/10 bg-black">
      <Marquee duration={46} className="py-2">
        <div className="flex items-center gap-8 pr-8">
          {ticker.map((item) => (
            <span
              key={item}
              className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.22em] text-white/65 sm:text-[10px]"
            >
              {item}
              <span className="text-wec-red">/</span>
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
