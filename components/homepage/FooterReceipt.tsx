'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { ContributionDay } from '@/lib/github';
import { Grid, toWeeks } from './MachineScreen';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Brew = { total: number; days: ContributionDay[]; activeDays: number; longest: number; best: ContributionDay };

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const fmt = (date: string) => {
  const [, m, d] = date.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
};
const ZIGZAG =
  'conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/.9rem 51% repeat-x, linear-gradient(#000,#000) top/100% 50% no-repeat';

function Row({ k, v }: { k: string; v: string | number }) {
  return (
    <div className="flex justify-between leading-[1.7]">
      <span>{k}</span>
      <span>{v}</span>
    </div>
  );
}

/**
 * Footer receipt: a little ticket printer that prints the last year of GitHub
 * as you reach the bottom of the page (desktop only).
 */
export default function FooterReceipt() {
  const ref = useRef<HTMLDivElement>(null);
  const [brew, setBrew] = useState<Brew | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/github')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Brew | null) => alive && setBrew(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        const paper = ref.current?.querySelector<HTMLElement>('[data-paper]');
        if (!paper) return;
        // prints out in little steps, like a real thermal printer
        gsap.fromTo(
          paper,
          { yPercent: -100 },
          {
            yPercent: 0,
            ease: 'steps(14)',
            scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom bottom', scrub: 0.4 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [brew] },
  );

  const weeks = brew ? toWeeks(brew.days) : null;

  return (
    <div ref={ref} className="absolute right-[6vw] top-10 hidden w-[22rem] desktop:block">
      {/* the printer */}
      <div className="relative z-10 rounded-[0.9rem] bg-[#3a3631] px-5 pb-3 pt-3 shadow-[0_0.6rem_1.2rem_rgba(40,30,20,0.3)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.6rem] tracking-[0.3em] text-[#d8d2c4]">THE LEAH CAFÉ · RECEIPTS</span>
          <span className="h-2 w-2 rounded-full bg-[#8fd16a] shadow-[0_0_6px_#8fd16a]" />
        </div>
        <div className="mt-2.5 h-[0.45rem] rounded-full bg-[#141210] shadow-[inset_0_2px_3px_rgba(0,0,0,0.7)]" />
      </div>
      {/* paper comes out of the slot */}
      <div className="-mt-2 overflow-hidden px-3 pt-2">
        <a
          data-paper
          href="https://github.com/abstractcubism"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-[#fbfaf3] px-6 pb-8 pt-5 font-mono text-[0.78rem] text-[#2b2a26] [filter:drop-shadow(0_0.5rem_0.8rem_rgba(60,35,10,0.2))]"
          style={{ WebkitMask: ZIGZAG, mask: ZIGZAG }}
        >
          <div className="text-center text-[1.6rem] font-semibold italic leading-none" style={{ fontFamily: 'var(--font-display)' }}>
            the leah café
          </div>
          <div className="mt-1 text-center text-[0.6rem] tracking-[0.24em] text-[#6b6860]">TODAY&apos;S SPECIALS · LAST 12 MO</div>
          <div className="my-3 border-t-2 border-dotted border-[#9a968c]" />
          {brew ? (
            <>
              <Row k="COMMITS" v={brew.total} />
              <Row k="DAYS BREWING" v={brew.activeDays} />
              <Row k={`BEST DAY ${fmt(brew.best.date).toUpperCase()}`} v={brew.best.count} />
              <Row k="LONGEST STREAK" v={`${brew.longest} DAYS`} />
              <div className="my-3 border-t-2 border-dotted border-[#9a968c]" />
              {weeks && <Grid weeks={weeks} max={brew.best.count} cell={4} gap={1.3} />}
            </>
          ) : (
            <Row k="1 × FRESH COMMITS" v="DAILY" />
          )}
          <div className="my-3 border-t-2 border-dotted border-[#9a968c]" />
          <div className="text-center text-[0.6rem] tracking-[0.3em] text-[#6b6860]">— THANKS FOR STOPPING BY —</div>
          <div className="mt-1.5 text-center text-[0.66rem] text-[#3d6b2f]">github.com/abstractcubism →</div>
        </a>
      </div>
    </div>
  );
}
