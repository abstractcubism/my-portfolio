'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Caveat } from 'next/font/google';
import type { ContributionDay } from '@/lib/github';

const hand = Caveat({ subsets: ['latin'], weight: ['600'], display: 'swap' });

type Brew = {
  total: number;
  days: ContributionDay[];
  activeDays: number;
  longest: number;
  best: ContributionDay;
};

const LOGIN = 'abstractcubism';
const INK = '#2b2a26';
/** unlit → brightest pixel */
const PX = ['#2c3d27', '#5f8a3c', '#7fb04d', '#a6d36a', '#d6f59a'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const fmt = (date: string) => {
  const [, m, d] = date.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
};
const level = (c: number, max: number) => {
  if (c <= 0) return 0;
  const r = c / Math.max(max, 1);
  return r <= 0.15 ? 1 : r <= 0.4 ? 2 : r <= 0.7 ? 3 : 4;
};

/** Sunday-first weeks, padded with nulls before the first day */
export function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = Array(new Date(days[0].date + 'T00:00:00Z').getUTCDay()).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
}

/** The pixel grid as SVG so it scales with the machine. */
export function Grid({ weeks, max, cell, gap, glow }: { weeks: (ContributionDay | null)[][]; max: number; cell: number; gap: number; glow?: boolean }) {
  const step = cell + gap;
  return (
    <svg viewBox={`0 0 ${weeks.length * step - gap} ${7 * step - gap}`} className="block h-auto w-full" aria-hidden="true">
      {glow && (
        <defs>
          <filter id="px-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={cell * 0.35} result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
      )}
      {weeks.map((w, wi) =>
        w.map((d, di) => {
          if (!d) return null;
          const lv = level(d.count, max);
          return (
            <rect
              key={d.date}
              x={wi * step}
              y={di * step}
              width={cell}
              height={cell}
              rx={cell * 0.15}
              fill={PX[lv]}
              filter={glow && lv ? 'url(#px-glow)' : undefined}
            >
              <title>{`${d.count || 'no'} commit${d.count === 1 ? '' : 's'} · ${fmt(d.date)}`}</title>
            </rect>
          );
        }),
      )}
    </svg>
  );
}

/**
 * A little pixel display on the hero's espresso machine showing the last year of
 * GitHub contributions. Click it to open the zoomed "brew log".
 * Rendered inside HeroCafe's machineScreen slot (the panel between the gauges).
 */
export default function MachineScreen() {
  const [brew, setBrew] = useState<Brew | null>(null);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/github')
      .then(r => (r.ok ? r.json() : null))
      .then((d: Brew | null) => alive && setBrew(d))
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      opener?.focus();
    };
  }, [open]);

  if (!brew) return null;
  const weeks = toWeeks(brew.days);
  const max = brew.best.count;

  const monthLabels: { i: number; m: string }[] = [];
  let last = '';
  weeks.forEach((w, i) => {
    const f = w.find(Boolean);
    if (!f) return;
    const m = f.date.slice(5, 7);
    if (m !== last && f.date.slice(8) <= '07') monthLabels.push({ i, m: MONTHS[Number(m) - 1] });
    last = m;
  });

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`GitHub activity: ${brew.total} contributions in the last year. Open the brew log`}
        className="pointer-events-auto block w-full cursor-zoom-in rounded-[0.35rem] border-[3px] bg-[#16200f] px-[0.3rem] pt-[0.25rem] pb-[0.15rem] shadow-[inset_0_0_0.5rem_#000a] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] motion-safe:animate-[screen-on_0.6s_ease-out]"
        style={{ borderColor: INK }}
      >
        <Grid weeks={weeks} max={max} cell={2.8} gap={0.9} glow />
        <span className="mt-[0.1rem] block text-center font-mono text-[0.42rem] tracking-[0.2em] text-[#a6d36a]">
          {brew.total} COMMITS · 12 MO
        </span>
      </button>

      {/* blurb */}
      <span
        aria-hidden="true"
        className={`${hand.className} pointer-events-none absolute left-[205%] -top-[95%] whitespace-nowrap text-[1.45rem] leading-none text-[#b0542e] -rotate-[4deg]`}
      >
        ↙ what i&apos;ve been brewing
      </span>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] grid place-items-center bg-[#1f2b1d]/80 p-6 backdrop-blur-[2px] motion-safe:animate-[brew-fade_0.2s_ease-out]"
            onClick={e => e.target === e.currentTarget && setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="brew-log-title"
              className="w-[min(70rem,100%)] rounded-[1.3rem] border-4 bg-[#8fb06a] px-[1.6rem] pt-[1.3rem] pb-[1.1rem] shadow-[0.6rem_0.7rem_0_#2b2a26] motion-safe:animate-[brew-pop_0.3s_cubic-bezier(.2,1.3,.4,1)]"
              style={{ borderColor: INK }}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 id="brew-log-title" className="font-mono text-[0.75rem] tracking-[0.25em] text-[#2b2a26]">
                  THE LEAH CAFÉ · BREW LOG
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid h-[2rem] w-[2rem] place-items-center rounded-full border-[2.5px] bg-[#fbf6ea] font-mono text-[1.1rem] leading-none text-[#2b2a26] transition-transform hover:rotate-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b2a26]"
                  style={{ borderColor: INK }}
                >
                  ×
                </button>
              </div>
              <div
                className="rounded-[0.8rem] border-4 bg-[#16200f] px-[1.1rem] pt-[1rem] pb-[0.9rem] shadow-[inset_0_0_1.4rem_#000c]"
                style={{ borderColor: INK }}
              >
                <div className="relative mb-1 h-[1.1rem] font-mono text-[0.7rem] text-[#a6d36a]/60" aria-hidden="true">
                  {monthLabels.map(({ i, m }) => (
                    <span key={i} className="absolute" style={{ left: `${(i / weeks.length) * 100}%` }}>{m}</span>
                  ))}
                </div>
                <Grid weeks={weeks} max={max} cell={14} gap={3.6} glow />
                <p className="sr-only">
                  {brew.total} contributions across {brew.activeDays} days in the last year. Busiest day {fmt(brew.best.date)} with {brew.best.count}. Longest streak {brew.longest} days.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.75rem] tracking-[0.12em] text-[#a6d36a]" aria-hidden="true">
                  <span>{brew.total} CONTRIBUTIONS</span>
                  <span>{brew.activeDays} DAYS</span>
                  <span>STREAK {brew.longest}D</span>
                  <span>BEST {fmt(brew.best.date).toUpperCase()} · {brew.best.count}</span>
                  <a
                    href={`https://github.com/${LOGIN}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto text-[#d6f59a] underline-offset-4 hover:underline"
                  >
                    ▮ github.com/{LOGIN} →
                  </a>
                </div>
              </div>
              <p className={`${hand.className} mt-3 text-[1.35rem] leading-none text-[#2b2a26]`}>brighter pixel = more commits</p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
