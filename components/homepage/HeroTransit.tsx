'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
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
  { name: 'bloomberg women in data', year: "'25", detail: 'credit card churn models at the invitational' },
  { name: 'construction specialties', year: "'25–'26", detail: 'ai engineer intern: multi-agent itsm + analytics app' },
  { name: 'reroot', year: "'26", detail: 'housing + roommate matching with an llm ranking engine', note: 'hackathon finalist!' },
  { name: 'taxflow', year: "'26–", detail: 'full-stack: stripe + ml/llm transaction classifier' },
  { name: "macy's", year: "'26–", detail: 'agents for 200+ merchants, lookups 4 min → under 60 s' },
  { name: 'rutgers oit', year: "'24–", detail: 'head supervisor of a 200-consultant help desk' },
  { name: 'rutgers', year: "'23–'27", detail: 'cs + business analytics & it (bait)', note: 'graduating soon' },
];

export const TERMINUS = { name: 'your team', note: 'this is where you come in' };

type Pt = { x: number; y: number };
type Side = 'above' | 'below' | 'left';
type Placed = { x: number; y: number; side: Side; len: number };

const CORNER = 36;

/** Build the route polyline for a hero of size w×h. */
function route(w: number, h: number) {
  const pad = Math.max(32, w * 0.06);
  const y1 = h * 0.78; // bottom run
  const yTop = h * 0.24; // top run
  const x1 = w * 0.42; // where the line turns up
  const rise = y1 - yTop;
  const c = Math.min(h * 0.08, 70); // 45° corner on the right side
  const xR = w - pad * 1.6;
  // 45° part, leaving the top run at least ~28% of the width; any extra rise is vertical
  let dx = Math.max(0, Math.min(rise, w * 0.26, xR - c - x1 - w * 0.28));
  if (rise - dx < 48) dx = rise;
  const xEnd = x1 + w * 0.12;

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
    [xAt(pts[0], pts[1], pad + w * 0.02), 'below'],
    [xAt(pts[0], pts[1], pad + (x1 - pad) * 0.5), 'below'],
    [xAt(pts[0], pts[1], x1 - w * 0.02), 'below'],
    [lerp(pts[3], pts[4], 0.22), 'above'],
    [lerp(pts[3], pts[4], 0.78), 'below'],
    [lerp(pts[5], pts[6], 0.2), 'left'],
    [lerp(pts[5], pts[6], 0.75), 'left'],
    [lerp(pts[7], pts[8], 0.18), 'below'],
  ];

  // solid line runs to the last station (rutgers); a dotted run continues to the terminus
  const last = stations[stations.length - 1][0];
  const solid = [...pts.slice(0, 8), last];
  const dotted = [last, pts[8]];
  return { pts, stations, solid, dotted };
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

  const geo = size ? route(size.w, size.h) : null;
  const lineW = size ? Math.max(10, Math.min(22, size.h * 0.018)) : 14;
  const d = geo ? roundedPath(geo.solid, CORNER) : '';
  const dDot = geo ? roundedPath(geo.dotted, CORNER) : '';

  // Station positions along the drawn path (needs the real <path>)
  useIsoLayoutEffect(() => {
    const path = pathRef.current;
    if (!geo || !path) return;
    setPlaced(geo.stations.map(([p, side]) => ({ ...p, side, len: lengthAt(path, p) })));
    setEnd(geo.dotted[1]);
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
            <Terminus p={end} />
          </li>
        )}
      </ol>
    </div>
  );
}

function labelPos(side: Side): React.CSSProperties {
  if (side === 'above') return { left: '50%', bottom: '1.5rem', transform: 'translateX(-50%)', textAlign: 'center' };
  if (side === 'left') return { right: '1.7rem', top: '50%', transform: 'translateY(-50%)', textAlign: 'right' };
  return { left: '50%', top: '1.5rem', transform: 'translateX(-50%)', textAlign: 'center' };
}

/** where a handwritten note sits: on the opposite side from the tag */
function notePos(side: Side): React.CSSProperties {
  if (side === 'above') return { left: '-2rem', bottom: '5.4rem' };
  if (side === 'left') return { left: '1.6rem', top: '-0.9rem' };
  return { left: '3.6rem', top: '2.2rem' };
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

function Terminus({ p }: { p: Pt }) {
  return (
    <div className="pointer-events-auto absolute" style={{ left: p.x, top: p.y }}>
      <a href="#projects" data-late className="group absolute -translate-x-1/2 -translate-y-1/2 block" aria-label="next stop: your team. see my work">
        <Image
          src="/stickers/matchasticker.png"
          alt=""
          width={120}
          height={120}
          priority
          className="h-[5.5rem] w-[5.5rem] max-w-none rotate-[8deg] drop-shadow-[0_6px_8px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:rotate-[-4deg] group-hover:scale-110"
        />
      </a>
      <div data-late className="absolute left-0 top-[3.2rem] -translate-x-1/2 rotate-[-2deg]">
        <span className="relative block w-max rounded-[0.2rem] bg-[#fffdf8] px-4 pt-2.5 pb-2 text-center shadow-[0_3px_8px_rgba(60,45,20,0.14)]">
          <span aria-hidden="true" className="absolute -top-[0.45rem] left-1/2 h-[0.9rem] w-[3rem] -translate-x-1/2 rotate-[3deg] bg-[var(--color-accent)]/30" />
          <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--color-accent)]">NEXT STOP</span>
          <span className="block font-[family-name:var(--font-display)] italic font-bold text-[1.8rem] leading-none text-[var(--color-accent)]">{TERMINUS.name}</span>
        </span>
      </div>
      <span
        data-late
        aria-hidden="true"
        className={`${hand.className} absolute left-[3.6rem] -top-[3.4rem] whitespace-nowrap text-[1.45rem] leading-none text-[#b0542e] rotate-[-6deg]`}
      >
        ↙ {TERMINUS.note}
      </span>
    </div>
  );
}

/** Below lg: a vertical strip map, taped into the scrapbook. */
export function TransitStrip() {
  return (
    <ol data-no-glow className="lg:hidden relative mt-10 ml-[0.45rem] border-l-[0.6rem] border-[var(--color-accent)] pl-6 space-y-3" aria-label="the leah line: my path so far">
      {STOPS.slice(3).map(s => (
        <li key={s.name} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.35rem] top-[0.15rem] h-[1.1rem] w-[1.1rem] rounded-full border-[0.2rem] border-[#3a3833] bg-[#fffdf8]" />
          <span className="block text-[0.95rem] font-semibold leading-tight">{s.name}</span>
          <span className="block text-[0.8rem] leading-snug text-[var(--muted-foreground)]"><span className="font-mono text-[0.7rem]">{s.year}</span> · {s.detail}</span>
        </li>
      ))}
      <li className="relative -ml-[0.6rem] border-l-[0.6rem] border-dotted border-[var(--background)] pl-[0.6rem] pt-1">
        <Image src="/stickers/matchasticker.png" alt="" width={80} height={80} className="absolute -left-[3.6rem] -top-[0.4rem] h-[3.2rem] w-[3.2rem] max-w-none rotate-[8deg] drop-shadow-[0_4px_6px_rgba(0,0,0,0.2)]" />
        <span className="block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--color-accent)]">NEXT STOP</span>
        <span className="block font-[family-name:var(--font-display)] italic font-bold text-[1.6rem] leading-none text-[var(--color-accent)]">{TERMINUS.name}</span>
      </li>
    </ol>
  );
}
