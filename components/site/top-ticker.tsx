import { Marquee } from "@/components/ui/marquee";
import { ticker } from "@/lib/site";

export function TopTicker() {
  return (
    <div className="relative z-50 bg-wec-yellow text-navy">
      <Marquee duration={52} className="py-2">
        <div className="flex items-center gap-7 pr-7">
          {ticker.map((item) => (
            <span
              key={item}
              className="flex items-center gap-7 font-mono text-[9px] font-bold uppercase tracking-[0.22em] sm:text-[10px]"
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
