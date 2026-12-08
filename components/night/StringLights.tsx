/*
 * A strand of café string lights, only switched on after hours. The wire is
 * drawn in a 1000×100 box stretched over whatever it's placed on, so it sags
 * the same at any width; bulbs are real elements so they stay round.
 */

const COLORS = ['#ffd58a', '#ffbf73', '#ffe3a6'];

export default function StringLights({
  className = '',
  bulbs = 16,
  sag = 0.55,
  swags = 1,
  colors = COLORS,
}: {
  className?: string;
  bulbs?: number;
  /** 0..1 share of the box height the wire drops */
  sag?: number;
  swags?: number;
  colors?: string[];
}) {
  const y = (t: number) => 6 + Math.abs(Math.sin(Math.PI * t * swags)) * sag * 88;
  let d = '';
  for (let i = 0; i <= 80; i++) d += `${i ? 'L' : 'M'}${(i / 80) * 1000} ${y(i / 80).toFixed(2)}`;

  return (
    <div aria-hidden className={`night-only pointer-events-none absolute ${className}`}>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path d={d} fill="none" stroke="#17150f" strokeWidth="1.6" vectorEffect="non-scaling-stroke" opacity="0.85" />
      </svg>
      {Array.from({ length: bulbs }).map((_, i) => {
        const t = (i + 0.5) / bulbs;
        const c = colors[i % colors.length];
        return (
          <span
            key={i}
            className="night-bulb absolute h-[0.7rem] w-[0.5rem] -translate-x-1/2 rounded-b-full"
            style={{
              left: `${t * 100}%`,
              top: `calc(${y(t)}% - 0.1rem)`,
              background: c,
              boxShadow: `0 0 0.4rem 0.15rem ${c}, 0 0 1.4rem 0.5rem ${c}66`,
              animationDelay: `${(i * 0.37) % 2.4}s`,
            }}
          />
        );
      })}
    </div>
  );
}
