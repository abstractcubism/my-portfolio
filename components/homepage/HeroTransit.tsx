'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * "The leah line": a subway-map style route that bends around the hero.
 * The SVG line and the station buttons are positioned from the hero's real
 * size, so it reflows on any screen (lg and up). Below lg the hero shows
 * <TransitStrip />, a vertical strip map, instead.
 */

export type Stop = {
  name: string;
  year: string;
  detail: string;
};

export const STOPS: Stop[] = [
  { name: 'voorhees cs academy', year: "'19–'23", detail: 'four-year technical program: java, python, sql, ml' },
  { name: 'rutgers', year: "'23", detail: 'cs + business analytics & it (bait)' },
  { name: 'rutgers oit', year: "'24–", detail: 'head supervisor of a 200-consultant help desk' },
  { name: 'bloomberg women in data', year: "'25", detail: 'credit card churn models at the invitational' },
  { name: 'construction specialties', year: "'25–'26", detail: 'ai engineer intern: multi-agent itsm + analytics app' },
  { name: 'reroot', year: "'26", detail: 'techstart hackathon finalist: housing + roommate matching' },
  { name: 'taxflow', year: "'26–", detail: 'full-stack: stripe + ml/llm transaction classifier' },
  { name: "macy's", year: "'26–", detail: 'agents for 200+ merchants, lookups 4 min → under 60 s' },
];

export const TERMINUS = { name: 'your team', year: "may '27", detail: 'next stop' };

type Pt = { x: number; y: number };
type Side = 'above' | 'below' | 'left';
type Placed = { x: number; y: number; side: Side; len: number };

const CORNER = 36;

/** Build the route polyline for a hero of size w×h. */
function route(w: number, h: number) {
  const pad = Math.max(32, w * 0.06);
  const y1 = h * 0.78; // bottom run
  const yTop = h * 0.24; // top run
  const x1 = w * 0.4; // where the line turns up
  const rise = y1 - yTop;
  const c = Math.min(h * 0.08, 70); // 45° corner on the right side
  const xR = w - pad * 1.6;
  // 45° part, leaving the top run at least ~28% of the width; any extra rise is vertical
  let dx = Math.max(0, Math.min(rise, w * 0.26, xR - c - x1 - w * 0.28));
  if (rise - dx < 48) dx = rise;
  const xEnd = x1 + w * 0.15;

  const pts: Pt[] = [
    { x: -40, y: y1 }, // 0 enters from the left edge
    { x: x1, y: y1 }, // 1
    { x: x1 + dx, y: y1 - dx }, // 2
    { x: x1 + dx, y: yTop }, // 3
    { x: xR - c, y: yTop }, // 4
    { x: xR, y: yTop + c }, // 5
    { x: xR, y: y1 - c }, // 6
    { x: xR - c, y: y1 }, // 7
    { x: xEnd, y: y1 }, // 8 terminus
  ];

  const lerp = (a: Pt, b: Pt, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const xAt = (a: Pt, b: Pt, x: number) => lerp(a, b, (x - a.x) / (b.x - a.x));

  // [point, label side]
  const stations: [Pt, Side][] = [
    [xAt(pts[0], pts[1], pad + w * 0.04), 'below'],
    [xAt(pts[0], pts[1], pad + (x1 - pad) * 0.45), 'below'],
    [xAt(pts[0], pts[1], x1 - (x1 - pad) * 0.08), 'below'],
    [lerp(pts[3], pts[4], 0.22), 'above'],
    [lerp(pts[3], pts[4], 0.78), 'below'],
    [lerp(pts[5], pts[6], 0.2), 'left'],
    [lerp(pts[5], pts[6], 0.75), 'left'],
    [lerp(pts[7], pts[8], 0.35), 'below'],
  ];

  return { pts, stations };
}

/** Polyline → SVG path with rounded corners. */
function roundedPath(pts: Pt[], r: number) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i - 1], c = pts[i], n = pts[i + 1];
    const l1 = Math.hypot(c.x - p.x, c.y - p.y);
    const l2 = Math.hypot(n.x - c.x, n.y - c.y);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    if (rr < 0.5) {
      d += ` L ${c.x} ${c.y}`;
      continue;
    }
    const a = { x: c.x - ((c.x - p.x) / l1) * rr, y: c.y - ((c.y - p.y) / l1) * rr };
    const b = { x: c.x + ((n.x - c.x) / l2) * rr, y: c.y + ((n.y - c.y) / l2) * rr };
    d += ` L ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L ${last.x} ${last.y}`;
}

/** Distance along the path closest to p (coarse search is plenty here). */
function lengthAt(path: SVGPathElement, p: Pt) {
  const total = path.getTotalLength();
  let best = 0, bestD = Infinity;
  for (let s = 0; s <= total; s += 4) {
    const q = path.getPointAtLength(s);
    const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
    if (d < bestD) { bestD = d; best = s; }
  }
  return best;
}

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function HeroTransit({ start }: { start: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trainRef = useRef<SVGGElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);
  const [end, setEnd] = useState<Placed | null>(null);
  const played = useRef(false);

  // Track the hero's size
  useIsoLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setSize(s => (s && Math.abs(s.w - width) < 1 && Math.abs(s.h - height) < 1 ? s : { w: width, h: height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const geo = size ? route(size.w, size.h) : null;
  const lineW = size ? Math.max(10, Math.min(22, size.h * 0.018)) : 14;
  const d = geo ? roundedPath(geo.pts, CORNER) : '';

  // Station positions along the drawn path (needs the real <path>)
  useIsoLayoutEffect(() => {
    const path = pathRef.current;
    if (!geo || !path) return;
    setPlaced(geo.stations.map(([p, side]) => ({ ...p, side, len: lengthAt(path, p) })));
    const last = geo.pts[geo.pts.length - 1];
    setEnd({ ...last, side: 'below', len: path.getTotalLength() });
  }, [d]);

  // Draw-in animation, once
  useEffect(() => {
    const path = pathRef.current;
    const box = boxRef.current;
    if (!start || !path || !box || !placed.length || played.current) return;
    played.current = true;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stations = gsap.utils.toArray<HTMLElement>('[data-stop]', box);
    const terminus = box.querySelector<HTMLElement>('[data-terminus]');
    const train = trainRef.current;

    if (reduce) {
      gsap.set([...stations, terminus], { autoAlpha: 1 });
      return;
    }

    const total = path.getTotalLength();
    const dur = 2.6;
    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: total, strokeDashoffset: total });
      gsap.set([...stations, terminus], { autoAlpha: 0, y: 6 });
      const tl = gsap.timeline({ delay: 0.35 });
      tl.to(path, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, 0);

      // the train rides just ahead of the drawn line
      if (train) {
        const prog = { s: 0 };
        tl.set(train, { autoAlpha: 1 }, 0);
        tl.to(prog, {
          s: total,
          duration: dur,
          ease: 'power1.inOut',
          onUpdate: () => {
            const p = path.getPointAtLength(prog.s);
            const q = path.getPointAtLength(Math.min(total, prog.s + 2));
            const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
            train.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang})`);
          },
        }, 0);
        tl.to(train, { autoAlpha: 0, duration: 0.3 }, dur);
      }

      // power1.inOut: invert to find when the line reaches each stop
      const timeFor = (len: number) => {
        const f = len / total;
        const t = f < 0.5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2);
        return t * dur;
      };
      stations.forEach((el, i) => {
        tl.to(el, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }, timeFor(placed[i]?.len ?? 0));
      });
      if (terminus) tl.to(terminus, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, dur - 0.05);
    }, box);

    return () => ctx.revert();
  }, [start, placed]);

  return (
    <div ref={boxRef} data-no-glow className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-label="the leah line: my path so far">
      {geo && (
        <svg width={size!.w} height={size!.h} className="absolute inset-0 overflow-visible" aria-hidden="true">
          {/* soft casing so the line reads on the paper texture */}
          <path d={d} fill="none" stroke="var(--background)" strokeWidth={lineW + 8} strokeLinecap="round" strokeLinejoin="round" />
          <path ref={pathRef} d={d} fill="none" stroke="var(--color-accent)" strokeWidth={lineW} strokeLinecap="round" strokeLinejoin="round" />
          <g ref={trainRef} style={{ opacity: 0 }}>
            <rect x={-24} y={-12} width={48} height={24} rx={12} fill="var(--foreground)" />
            <circle cx={13} cy={0} r={4} fill="var(--background)" />
          </g>
        </svg>
      )}

      <ol className="contents">
        {placed.map((p, i) => (
          <li key={STOPS[i].name} className="contents">
            <Station stop={STOPS[i]} p={p} />
          </li>
        ))}
        {end && (
          <li className="contents">
            <Terminus p={end} />
          </li>
        )}
      </ol>
    </div>
  );
}

function labelPos(side: Side): React.CSSProperties {
  if (side === 'above') return { left: '50%', bottom: '1.4rem', transform: 'translateX(-50%)', textAlign: 'center' };
  if (side === 'left') return { right: '1.6rem', top: '50%', transform: 'translateY(-50%)', textAlign: 'right' };
  return { left: '50%', top: '1.4rem', transform: 'translateX(-50%)', textAlign: 'center' };
}

function Station({ stop, p }: { stop: Stop; p: Placed }) {
  return (
    <div data-stop className="pointer-events-auto absolute" style={{ left: p.x, top: p.y }}>
      <button
        type="button"
        className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        aria-label={`${stop.name}, ${stop.year}: ${stop.detail}`}
      >
        {/* station dot: white with a dark ring, like a map's local stop */}
        <span className="block h-[1.15rem] w-[1.15rem] rounded-full border-[0.2rem] border-[var(--foreground)] bg-[var(--background)] transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125" />
        <span className="absolute w-[13rem] pointer-events-none" style={labelPos(p.side)}>
          <span className="block text-[0.95rem] font-semibold leading-tight text-[var(--foreground)]">{stop.name}</span>
          <span className="block font-mono text-[0.7rem] tracking-wide text-[var(--muted-foreground)]">{stop.year}</span>
          <span className="block max-h-0 overflow-hidden text-[0.8rem] leading-snug text-[var(--muted-foreground)] opacity-0 transition-all duration-300 group-hover:max-h-16 group-hover:opacity-100 group-focus-visible:max-h-16 group-focus-visible:opacity-100">
            {stop.detail}
          </span>
        </span>
      </button>
    </div>
  );
}

function Terminus({ p }: { p: Placed }) {
  return (
    <div data-terminus className="pointer-events-auto absolute" style={{ left: p.x, top: p.y }}>
      <div className="absolute -translate-x-1/2 -translate-y-1/2">
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[var(--color-accent)] opacity-30 motion-safe:animate-ping" />
        {/* transfer-style terminus: bigger, dark ring, accent core */}
        <span className="relative grid h-[2.4rem] w-[2.4rem] place-items-center rounded-full border-[0.25rem] border-[var(--foreground)] bg-[var(--background)]">
          <span className="h-[1rem] w-[1rem] rounded-full bg-[var(--color-accent)]" />
        </span>
      </div>
      <a
        href="#projects"
        className="absolute left-0 top-[1.9rem] -translate-x-1/2 whitespace-nowrap text-center group"
      >
        <span className="block font-mono text-[0.7rem] tracking-[0.18em] text-[var(--color-accent)]">NEXT STOP</span>
        <span className="block text-[1.15rem] font-bold leading-tight text-[var(--foreground)] group-hover:text-[var(--color-accent)] transition-colors">
          {TERMINUS.name}
        </span>
        <span className="block font-mono text-[0.7rem] text-[var(--muted-foreground)]">{TERMINUS.year}</span>
      </a>
    </div>
  );
}

/** Below lg: a vertical strip map, like the line diagram inside a subway car. */
export function TransitStrip() {
  return (
    <ol data-no-glow className="lg:hidden relative mt-10 ml-[0.45rem] border-l-[0.6rem] border-[var(--color-accent)] pl-6 space-y-3" aria-label="the leah line: my path so far">
      {STOPS.slice(3).map(s => (
        <li key={s.name} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.35rem] top-[0.15rem] h-[1.1rem] w-[1.1rem] rounded-full border-[0.2rem] border-[var(--foreground)] bg-[var(--background)]" />
          <span className="block text-[0.95rem] font-semibold leading-tight">{s.name}</span>
          <span className="block text-[0.8rem] leading-snug text-[var(--muted-foreground)]"><span className="font-mono text-[0.7rem]">{s.year}</span> · {s.detail}</span>
        </li>
      ))}
      <li className="relative">
        <span aria-hidden="true" className="absolute -left-[2.75rem] -top-[0.1rem] grid h-[1.9rem] w-[1.9rem] place-items-center rounded-full border-[0.22rem] border-[var(--foreground)] bg-[var(--background)]">
          <span className="h-[0.75rem] w-[0.75rem] rounded-full bg-[var(--color-accent)]" />
        </span>
        <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--color-accent)]">NEXT STOP</span>
        <span className="block text-[1.05rem] font-bold leading-tight">{TERMINUS.name}</span>
      </li>
    </ol>
  );
}
