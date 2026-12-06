'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Caveat } from 'next/font/google';
import gsap from 'gsap';

const hand = Caveat({ subsets: ['latin'], weight: ['600'], display: 'swap' });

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
  /** optional handwritten margin note */
  note?: string;
};

export const STOPS: Stop[] = [
  { name: 'voorhees cs academy', year: "'19–'23", detail: 'four-year technical program: java, python, sql, ml' },
  { name: 'construction specialties', year: "'25–'26", detail: 'ai engineer intern: multi-agent itsm + analytics app' },
  { name: 'taxflow', year: "'26–", detail: 'full-stack: stripe + ml/llm transaction classifier' },
  { name: "macy's", year: "'26–", detail: 'agents for 200+ merchants, lookups 4 min → under 60 s' },
  { name: 'rutgers oit', year: "'24–", detail: 'head supervisor of a 200-consultant help desk' },
  { name: 'rutgers', year: "'23–'27", detail: 'cs + business analytics & it (bait)', note: 'graduating soon' },
];

export const TERMINUS = { name: 'your team', note: 'this is where you come in' };

type Pt = { x: number; y: number };
type Side = 'above' | 'below' | 'left' | 'right';
type Placed = { x: number; y: number; side: Side; len: number };

const CORNER = 36;

/** Build the route polyline for a hero of size w×h. */
export type Shape = 'loop' | 'switchback' | 'frame' | 'stairs';

const lerp = (a: Pt, b: Pt, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/**
 * Build the route for a hero of size w×h. Each shape returns the polyline
 * (ending at the terminus), the index where the solid part ends, and the
 * stations as [segment index, t along it, label side].
 */
function route(w: number, h: number, shape: Shape) {
  const pad = Math.max(32, w * 0.06);
  const xR = w - pad * 1.6;
  const c = Math.min(h * 0.08, 70);
  let pts: Pt[];
  let at: [number, number, Side][];

  if (shape === 'switchback') {
    // snakes down the right side: top run ←, hairpin, middle run →, hairpin, bottom run ←
    const yT = h * 0.2, yM = h * 0.5, yB = h * 0.8, xL = w * 0.5;
    pts = [
      { x: w + 40, y: yT }, { x: xL, y: yT }, { x: xL, y: yM }, { x: xR, y: yM }, { x: xR, y: yB }, { x: w * 0.5, y: yB },
    ];
    at = [[0, 0.3, 'above'], [0, 0.72, 'above'], [2, 0.28, 'below'], [2, 0.72, 'below'], [3, 0.5, 'left'], [4, 0.22, 'below']];
  } else if (shape === 'frame') {
    // runs around the edge of the screen, then cuts in toward the middle
    const yB = h * 0.84, yT = h * 0.16, xS = w * 0.58, d = h * 0.24;
    pts = [
      { x: -40, y: yB }, { x: xR - c, y: yB }, { x: xR, y: yB - c }, { x: xR, y: yT + c }, { x: xR - c, y: yT }, { x: xS, y: yT }, { x: xS - d, y: yT + d },
    ];
    at = [[0, 0.18, 'above'], [0, 0.5, 'above'], [2, 0.25, 'left'], [2, 0.75, 'left'], [4, 0.15, 'below'], [4, 0.75, 'below']];
  } else if (shape === 'stairs') {
    // climbs up and to the right in three steps
    const dy = h * 0.17, y0 = h * 0.8;
    const f1 = w * 0.24, f2 = w * 0.4, f3 = w * 0.56;
    pts = [
      { x: -40, y: y0 }, { x: f1, y: y0 }, { x: f1 + dy, y: y0 - dy }, { x: f2, y: y0 - dy },
      { x: f2 + dy, y: y0 - 2 * dy }, { x: f3, y: y0 - 2 * dy }, { x: f3 + dy, y: y0 - 3 * dy }, { x: w - pad * 1.8, y: y0 - 3 * dy },
    ];
    at = [[0, 0.4, 'below'], [0, 0.85, 'below'], [2, 0.5, 'below'], [4, 0.5, 'below'], [6, 0.15, 'below'], [6, 0.55, 'below']];
  } else {
    // loop: in from the left, up at 45°, across the top, down the right, back along the bottom
    const y1 = h * 0.78, yTop = h * 0.24, x1 = w * 0.42;
    const rise = y1 - yTop;
    let dx = Math.max(0, Math.min(rise, w * 0.26, xR - c - x1 - w * 0.28));
    if (rise - dx < 48) dx = rise;
    pts = [
      { x: -40, y: y1 }, { x: x1, y: y1 }, { x: x1 + dx, y: y1 - dx }, { x: x1 + dx, y: yTop }, { x: xR - c, y: yTop },
      { x: xR, y: yTop + c }, { x: xR, y: y1 - c }, { x: xR - c, y: y1 }, { x: x1 + w * 0.12, y: y1 },
    ];
    const s0 = (pad + w * 0.03 + 40) / (x1 + 40), s1 = (pad + (x1 - pad) * 0.62 + 40) / (x1 + 40);
    at = [[0, s0, 'below'], [0, s1, 'below'], [3, 0.25, 'above'], [3, 0.75, 'above'], [5, 0.5, 'left'], [7, 0.18, 'below']];
  }

  const stations: [Pt, Side][] = at.map(([i, t, side]) => [lerp(pts[i], pts[i + 1], t), side]);
  // solid line runs to the last station (rutgers); a dotted run continues to the terminus
  const [li] = at[at.length - 1];
  const last = stations[stations.length - 1][0];
  const solid = [...pts.slice(0, li + 1), last];
  const dotted = [last, ...pts.slice(li + 1)];
  const endNote: 'right' | 'left' = shape === 'stairs' ? 'left' : 'right';
  return { stations, solid, dotted, endNote };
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

export default function HeroTransit({ start, shape = 'loop' }: { start: boolean; shape?: Shape }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGPathElement>(null);
  const trainRef = useRef<SVGGElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);
  const [end, setEnd] = useState<Pt | null>(null);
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

  const geo = size ? route(size.w, size.h, shape) : null;
  const lineW = size ? Math.max(10, Math.min(22, size.h * 0.018)) : 14;
  const d = geo ? roundedPath(geo.solid, CORNER) : '';
  const dDot = geo ? roundedPath(geo.dotted, CORNER) : '';

  // Station positions along the drawn path (needs the real <path>)
  useIsoLayoutEffect(() => {
    const path = pathRef.current;
    if (!geo || !path) return;
    setPlaced(geo.stations.map(([p, side]) => ({ ...p, side, len: lengthAt(path, p) })));
    setEnd(geo.dotted[geo.dotted.length - 1]);
  }, [d]);

  // Draw-in animation, once
  useEffect(() => {
    const path = pathRef.current;
    const box = boxRef.current;
    if (!start || !path || !box || !placed.length || played.current) return;
    played.current = true;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stations = gsap.utils.toArray<HTMLElement>('[data-stop]', box);
    const extras = gsap.utils.toArray<HTMLElement>('[data-late]', box);
    const train = trainRef.current;

    if (reduce) {
      gsap.set([...stations, ...extras, dotRef.current], { autoAlpha: 1 });
      return;
    }

    const total = path.getTotalLength();
    const dur = 2.6;
    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: total, strokeDashoffset: total });
      gsap.set([...stations, ...extras], { autoAlpha: 0, y: 6 });
      gsap.set(dotRef.current, { autoAlpha: 0 });
      const tl = gsap.timeline({ delay: 0.35 });
      tl.to(path, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, 0);

      // the train rides the line as it's drawn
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
      tl.to(dotRef.current, { autoAlpha: 1, duration: 0.5 }, dur);
      tl.to(extras, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(2)', stagger: 0.12 }, dur + 0.2);
    }, box);

    return () => ctx.revert();
  }, [start, placed]);

  return (
    <div ref={boxRef} data-no-glow className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-label="the leah line: my path so far">
      {geo && (
        <svg width={size!.w} height={size!.h} className="absolute inset-0 overflow-visible" aria-hidden="true">
          <defs>
            {/* wobble the edges so the line looks drawn with a marker */}
            <filter id="leah-line-rough" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="2.2" />
            </filter>
          </defs>
          {/* pale matcha highlighter pass under the ink */}
          <path filter="url(#leah-line-rough)" d={d} fill="none" stroke="var(--color-accent)" strokeOpacity={0.18} strokeWidth={lineW + 12} strokeLinecap="round" strokeLinejoin="round" transform="translate(3 4)" />
          <g>
            <path ref={pathRef} d={d} fill="none" stroke="var(--color-accent)" strokeWidth={lineW} strokeLinecap="round" strokeLinejoin="round" />
            <path ref={dotRef} d={dDot} fill="none" stroke="var(--color-accent)" strokeWidth={lineW * 0.8} strokeLinecap="round" strokeDasharray={`0.1 ${lineW * 1.9}`} />
          </g>
          <g ref={trainRef} style={{ opacity: 0 }}>
            <rect x={-24} y={-12} width={48} height={24} rx={12} fill="var(--foreground)" />
            <circle cx={13} cy={0} r={4} fill="var(--background)" />
          </g>
        </svg>
      )}

      <ol className="contents">
        {placed.map((p, i) => (
          <li key={STOPS[i].name} className="contents">
            <Station stop={STOPS[i]} p={p} i={i} />
          </li>
        ))}
        {end && (
          <li className="contents">
            <Terminus p={end} noteLeft={geo?.endNote === 'left'} />
          </li>
        )}
      </ol>
    </div>
  );
}

function labelPos(side: Side): React.CSSProperties {
  if (side === 'above') return { left: '50%', bottom: '1.5rem', transform: 'translateX(-50%)', textAlign: 'center' };
  if (side === 'left') return { right: '1.7rem', top: '50%', transform: 'translateY(-50%)', textAlign: 'right' };
  if (side === 'right') return { left: '1.7rem', top: '50%', transform: 'translateY(-50%)', textAlign: 'left' };
  return { left: '50%', top: '1.5rem', transform: 'translateX(-50%)', textAlign: 'center' };
}

/** where a handwritten note sits: on the opposite side from the tag */
function notePos(side: Side): React.CSSProperties {
  if (side === 'above') return { left: '-2rem', bottom: '5.4rem' };
  if (side === 'left' || side === 'right') return { left: '1.6rem', top: '-0.9rem' };
  return { left: '-3rem', top: '4.4rem' };
}

const TILT = [-2, 1.5, -1, 2, -1.5, 1, -2, 1.5];

function Station({ stop, p, i }: { stop: Stop; p: Placed; i: number }) {
  return (
    <div data-stop className="pointer-events-auto absolute" style={{ left: p.x, top: p.y }}>
      <button
        type="button"
        className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        aria-label={`${stop.name}, ${stop.year}: ${stop.detail}`}
      >
        <span className="block h-[1.15rem] w-[1.15rem] rounded-full border-[0.2rem] border-[#3a3833] bg-[#fffdf8] transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125" />
        {/* paper tag, taped on */}
        <span className="absolute pointer-events-none" style={labelPos(p.side)}>
          <span
            className="relative block w-max max-w-[13rem] rounded-[0.2rem] bg-[#fffdf8] px-3 pt-2 pb-1.5 shadow-[0_3px_8px_rgba(60,45,20,0.14)]"
            style={{ transform: `rotate(${TILT[i % TILT.length]}deg)` }}
          >
            <span aria-hidden="true" className="absolute -top-[0.45rem] left-1/2 h-[0.9rem] w-[2.6rem] -translate-x-1/2 rotate-[-4deg] bg-[var(--color-accent)]/25" />
            <span className="block whitespace-nowrap text-[0.88rem] font-semibold leading-tight text-[#1a1a1a]">{stop.name}</span>
            <span className="block font-mono text-[0.68rem] tracking-wide text-[#77726a]">{stop.year}</span>
            <span className="hidden w-[12rem] mt-1 text-[0.78rem] leading-snug text-[#5f5b53] group-hover:block group-focus-visible:block">
              {stop.detail}
            </span>
          </span>
        </span>
      </button>
      {stop.note && (
        <span
          aria-hidden="true"
          className={`${hand.className} absolute whitespace-nowrap text-[1.45rem] leading-none text-[#b0542e] -rotate-[4deg]`}
          style={notePos(p.side)}
        >
          {stop.note}
        </span>
      )}
    </div>
  );
}

function Terminus({ p, noteLeft }: { p: Pt; noteLeft?: boolean }) {
  return (
    <div className="pointer-events-auto absolute" style={{ left: p.x, top: p.y }}>
      <a href="#projects" data-late className="group absolute -translate-x-1/2 -translate-y-1/2 block" aria-label="next stop: your team. see my work">
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[var(--color-accent)] opacity-25 motion-safe:animate-ping" />
        <span className="relative grid h-[2.6rem] w-[2.6rem] place-items-center rounded-full border-[0.25rem] border-[#3a3833] bg-[#fffdf8] transition-transform duration-300 group-hover:scale-110">
          <span className="h-[1.05rem] w-[1.05rem] rounded-full bg-[var(--color-accent)]" />
        </span>
      </a>
      <div data-late className="absolute left-0 top-[2.1rem] -translate-x-1/2 rotate-[-2deg]">
        <span className="relative block w-max rounded-[0.2rem] bg-[#fffdf8] px-4 pt-2.5 pb-2 text-center shadow-[0_3px_8px_rgba(60,45,20,0.14)]">
          <span aria-hidden="true" className="absolute -top-[0.45rem] left-1/2 h-[0.9rem] w-[3rem] -translate-x-1/2 rotate-[3deg] bg-[var(--color-accent)]/30" />
          <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--color-accent)]">NEXT STOP</span>
          <span className="block font-[family-name:var(--font-display)] italic font-bold text-[1.8rem] leading-none text-[var(--color-accent)]">{TERMINUS.name}</span>
        </span>
      </div>
      <span
        data-late
        aria-hidden="true"
        className={`${hand.className} absolute ${noteLeft ? 'right-[1.4rem] text-right' : 'left-[1.6rem]'} -top-[2.8rem] whitespace-nowrap text-[1.45rem] leading-none text-[#b0542e] rotate-[-6deg]`}
      >
        {noteLeft ? `${TERMINUS.note} ↘` : `↙ ${TERMINUS.note}`}
      </span>
    </div>
  );
}

/** Below lg: a vertical strip map, taped into the scrapbook. */
export function TransitStrip() {
  return (
    <ol data-no-glow className="lg:hidden relative mt-10 ml-[0.45rem] border-l-[0.6rem] border-[var(--color-accent)] pl-6 space-y-3" aria-label="the leah line: my path so far">
      {STOPS.slice(2).map(s => (
        <li key={s.name} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.35rem] top-[0.15rem] h-[1.1rem] w-[1.1rem] rounded-full border-[0.2rem] border-[#3a3833] bg-[#fffdf8]" />
          <span className="block text-[0.95rem] font-semibold leading-tight">{s.name}</span>
          <span className="block text-[0.8rem] leading-snug text-[var(--muted-foreground)]"><span className="font-mono text-[0.7rem]">{s.year}</span> · {s.detail}</span>
        </li>
      ))}
      <li className="relative -ml-[0.6rem] border-l-[0.6rem] border-dotted border-[var(--background)] pl-[0.6rem] pt-1">
        <span aria-hidden="true" className="absolute -left-[2.85rem] top-[0.2rem] grid h-[1.9rem] w-[1.9rem] place-items-center rounded-full border-[0.22rem] border-[#3a3833] bg-[#fffdf8]"><span className="h-[0.75rem] w-[0.75rem] rounded-full bg-[var(--color-accent)]" /></span>
        <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--color-accent)]">NEXT STOP</span>
        <span className="block font-[family-name:var(--font-display)] italic font-bold text-[1.6rem] leading-none text-[var(--color-accent)]">{TERMINUS.name}</span>
      </li>
    </ol>
  );
}
