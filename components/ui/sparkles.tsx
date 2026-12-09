import { cn } from "@/lib/utils";

const colors = ["#ffffff", "#f43a2f", "#2f63ff", "#ffc93c"];

// Deterministic positions keep server and client markup identical.
const sparks = Array.from({ length: 42 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 61 + 7) % 100,
  size: (i % 4) + 1,
  delay: (i % 12) * 0.38,
  color: colors[i % colors.length],
}));

export function Sparkles({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {sparks.map((spark, i) => (
        <span
          key={i}
          className="absolute animate-twinkle rounded-full"
          style={{
            left: `${spark.x}%`,
            top: `${spark.y}%`,
            width: spark.size,
            height: spark.size,
            backgroundColor: spark.color,
            animationDelay: `${spark.delay}s`,
            boxShadow: `0 0 ${spark.size * 4}px ${spark.color}`,
          }}
        />
      ))}
    </div>
  );
}
