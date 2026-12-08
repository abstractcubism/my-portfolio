'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import type { ContributionDay } from '@/lib/github';
import { toWeeks } from './MachineScreen';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** torn edges, top and bottom */
const ZIGZAG =
  'conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/.9rem 51% repeat-x, conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/.9rem 51% repeat-x';

const LINKS = [
  { k: 'EMAIL', v: 'leahhamiltonjobs@gmail.com', href: 'mailto:leahhamiltonjobs@gmail.com' },
  { k: 'LINKEDIN', v: '/in/leahhami', href: 'https://www.linkedin.com/in/leahhami' },
  { k: 'GITHUB', v: '/abstractcubism', href: 'https://github.com/abstractcubism' },
  { k: 'RÉSUMÉ', v: 'view →', href: '/resume' },
];

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

type Brew = { total: number; days: ContributionDay[]; activeDays: number; longest: number; best: ContributionDay };

/** "order number" = day of the year, so it changes daily */
function orderStamp(extra: number) {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const n = Math.floor((now.getTime() - start.getTime()) / 864e5) * 10 + extra;
  const date = `${MONTHS[now.getMonth()]} ${String(now.getDate()).padStart(2, '0')} ${now.getFullYear()}`;
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase();
  return { no: String(n).padStart(4, '0'), date, time };
}

function Rule() {
  return <div className="my-2.5 border-t-2 border-dotted border-[#9a968c]" />;
}

function Row({ k, v }: { k: string; v: string | number }) {
  return (
    <div className="flex items-baseline gap-1.5 leading-[1.7]">
      <span>{k}</span>
      <span className="mb-[0.3em] flex-1 border-b border-dotted border-[#cfc6b4]" />
      <span>{v}</span>
    </div>
  );
}

/**
 * The year of GitHub activity as thermal-printer dots: one dot per day,
 * bigger dot = more contributions. Black ink only, like a real receipt.
 */
function DotGrid({ days }: { days: ContributionDay[] }) {
  const weeks = toWeeks(days.slice(-26 * 7));
  const max = Math.max(1, ...days.map(d => d.count));
  const step = 10;
  return (
    <svg viewBox={`0 0 ${weeks.length * step} ${7 * step}`} className="mt-2 block h-auto w-full" aria-hidden="true">
      {weeks.map((w, wi) =>
        w.map((d, di) => {
          if (!d) return null;
          const r = d.count <= 0 ? 0.9 : 1.8 + 2.6 * Math.sqrt(d.count / max);
          return (
            <circle
              key={`${wi}-${di}`}
              cx={wi * step + step / 2}
              cy={di * step + step / 2}
              r={r}
              fill="currentColor"
              opacity={d.count <= 0 ? 0.22 : 0.9}
            />
          );
        }),
      )}
    </svg>
  );
}

function Barcode() {
  // fixed pattern so it doesn't change between renders
  const bars = [2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 2];
  let x = 0;
  return (
    <svg viewBox="0 0 120 22" className="mx-auto mt-3 block h-7 w-40" aria-hidden="true">
      {bars.map((w, i) => {
        const el = i % 2 === 0 ? <rect key={i} x={x} y={0} width={w * 1.2} height={22} fill="currentColor" /> : null;
        x += w * 1.25;
        return el;
      })}
    </svg>
  );
}

function Receipt({ brew, copy }: { brew: Brew | null; copy: number }) {
  // only stamp the time on the client, so server and client HTML agree
  const [stamp, setStamp] = useState<ReturnType<typeof orderStamp> | null>(null);
  useEffect(() => setStamp(orderStamp(copy)), [copy]);

  return (
    <div
      className="bg-[#fbfaf3] px-5 pb-6 pt-5 font-mono text-[0.7rem] text-[#2b2a26]"
      style={{ WebkitMask: ZIGZAG, mask: ZIGZAG }}
    >
      <div className="text-center text-[1.55rem] font-semibold italic leading-none" style={{ fontFamily: 'var(--font-display)' }}>
        the leah café
      </div>
      <div className="mt-1 text-center text-[0.55rem] tracking-[0.24em] text-[#6b6860]">OPEN DAILY · NOW HIRING ME</div>
      <Rule />
      <div className="flex justify-between text-[0.62rem] text-[#4a4842]">
        <span>ORDER #{stamp?.no ?? '----'}</span>
        <span>{stamp ? `${stamp.date} ${stamp.time}` : ''}</span>
      </div>
      <div className="flex justify-between text-[0.62rem] text-[#4a4842]">
        <span>SERVER: LEAH</span>
        <span>TABLE: YOU</span>
      </div>
      <Rule />
      <div className="font-bold">1 × LEAH HAMILTON</div>
      <div className="pl-3 text-[0.66rem] leading-snug text-[#4a4842]">
        + cs + business analytics, rutgers &apos;27
        <br />+ open to: swe · data · ai eng
      </div>

      {brew && (
        <>
          <Rule />
          <div className="mb-1 text-[0.58rem] tracking-[0.2em] text-[#6b6860]">HOUSE BREW · GITHUB · LAST 12 MO</div>
          <Row k="CONTRIBUTIONS" v={brew.total} />
          <Row k="DAYS BREWING" v={brew.activeDays} />
          <Row k="LONGEST STREAK" v={`${brew.longest} ${brew.longest === 1 ? 'DAY' : 'DAYS'}`} />
          <DotGrid days={brew.days} />
          <div className="mt-1 flex justify-between text-[0.5rem] tracking-[0.18em] text-[#8a867c]">
            <span>6 MO AGO</span>
            <span>TODAY</span>
          </div>
        </>
      )}

      <Rule />
      {LINKS.map(({ k, v, href }) => (
        <a
          key={k}
          href={href}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex justify-between gap-3 leading-[1.75] underline-offset-2 hover:underline"
        >
          <span>{k}</span>
          <span className="truncate text-[#3d6b2f]">{v}</span>
        </a>
      ))}
      <Rule />
      <div className="flex justify-between font-bold">
        <span>TOTAL</span>
        <span>1 COFFEE CHAT</span>
      </div>
      <div className="flex justify-between text-[0.62rem] text-[#4a4842]">
        <span>PAID WITH</span>
        <span>A HELLO</span>
      </div>
      <Barcode />
      <div className="mt-2 text-center text-[0.55rem] tracking-[0.3em] text-[#6b6860]">— THANKS FOR STOPPING BY —</div>
    </div>
  );
}

/** the printer itself, sitting on the counter */
function Printer({ busy }: { busy: boolean }) {
  return (
    <div aria-hidden="true" className="relative w-[23rem]">
      {/* top lid with the paper slot */}
      <div className="relative mx-auto h-[1.6rem] w-[21rem] rounded-t-[1.1rem] border-[3px] border-b-0 border-[#2b2a26] bg-[#4a453f]">
        <div className="absolute left-1/2 top-[0.55rem] h-[0.35rem] w-[19.5rem] -translate-x-1/2 rounded-full bg-[#141210] shadow-[inset_0_2px_3px_rgba(0,0,0,0.8)]" />
      </div>
      {/* body */}
      <div className="relative h-[5.4rem] rounded-b-[0.6rem] rounded-t-[0.5rem] border-[3px] border-[#2b2a26] bg-[linear-gradient(#3e3a34,#2f2b27)] px-5 pt-3 shadow-[0_0.6rem_1rem_rgba(40,30,20,0.25)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.55rem] tracking-[0.32em] text-[#d8d2c4]">THE LEAH CAFÉ · RECEIPTS</span>
          <span className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${busy ? 'bg-[#e8b04a] shadow-[0_0_6px_#e8b04a]' : 'bg-[#8fd16a] shadow-[0_0_6px_#8fd16a]'}`} />
            <span className="h-2 w-2 rounded-full bg-[#5a544c]" />
          </span>
        </div>
        {/* speaker grille + feed button */}
        <div className="mt-3 flex items-end justify-between">
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="h-1 w-1 rounded-full bg-[#1c1a17]" />
            ))}
          </div>
          <span className="rounded-[0.3rem] border-2 border-[#1c1a17] bg-[#5a544c] px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.2em] text-[#d8d2c4]">FEED</span>
        </div>
      </div>
      {/* rubber feet */}
      <div className="flex justify-between px-6">
        <span className="h-1.5 w-8 rounded-b bg-[#1c1a17]" />
        <span className="h-1.5 w-8 rounded-b bg-[#1c1a17]" />
      </div>
    </div>
  );
}

/**
 * Footer receipt: a thermal printer on the café counter that prints Leah's
 * receipt (who she is, her GitHub "house brew" stats, contact links) up out
 * of its slot as you reach the bottom of the page. "tear it off" rips the
 * receipt away and prints a fresh one. Desktop only.
 */
export default function FooterReceipt() {
  const ref = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const scrollTween = useRef<gsap.core.Tween | null>(null);
  const [brew, setBrew] = useState<Brew | null>(null);
  const [copy, setCopy] = useState(1);
  const [torn, setTorn] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch('/api/github')
      .then(r => (r.ok ? r.json() : null))
      .then((d: Brew | null) => alive && d && d.days?.length && setBrew(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        if (!paperRef.current) return;
        // prints out in little steps, like a real thermal printer
        scrollTween.current = gsap.fromTo(
          paperRef.current,
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: 'steps(18)',
            scrollTrigger: {
              trigger: ref.current?.closest('footer') ?? ref.current,
              start: 'top 75%',
              end: 'bottom bottom',
              scrub: 0.4,
              onUpdate: self => setBusy(self.progress > 0.02 && self.progress < 0.98),
            },
          },
        );
        return () => {
          scrollTween.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [brew] },
  );

  // shrink the whole printer + receipt to fit short screens (it sits on the counter)
  useEffect(() => {
    const root = ref.current;
    const paper = paperRef.current;
    if (!root || !paper) return;
    const fit = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const need = paper.offsetHeight + root.offsetHeight + 1.5 * rem;
      const room = window.innerHeight - 10.4 * rem;
      root.style.scale = String(Math.min(1, Math.max(0.6, room / need)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(paper);
    window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tear = () => {
    if (busy) return;
    const id = Date.now();
    if (!reduced()) setTorn(t => [...t, id]);
    setCopy(c => c + 1);

    // the scroll print has done its job; from here on the printer runs by itself
    if (scrollTween.current) {
      scrollTween.current.scrollTrigger?.kill();
      scrollTween.current.kill();
      scrollTween.current = null;
    }
    if (reduced() || !paperRef.current) return;
    setBusy(true);
    gsap.fromTo(
      paperRef.current,
      { yPercent: 100 },
      { yPercent: 0, ease: 'steps(18)', duration: 1.8, delay: 0.35, onComplete: () => setBusy(false) },
    );
  };

  // the torn-off copy flutters down off the counter
  useGSAP(
    () => {
      const el = ref.current?.querySelector<HTMLElement>(`[data-torn="${torn[torn.length - 1]}"]`);
      if (!el) return;
      const dir = Math.random() > 0.5 ? 1 : -1;
      gsap
        .timeline({ onComplete: () => setTorn(t => t.filter(x => String(x) !== el.dataset.torn)) })
        .to(el, { y: '-1.2rem', rotation: -4 * dir, duration: 0.14, ease: 'power2.out' })
        .to(el, { y: '120vh', x: `${-dir * 9}rem`, rotation: 26 * dir, duration: 1.3, ease: 'power2.in' })
        .to(el, { opacity: 0, duration: 0.3 }, '-=0.3');
    },
    { scope: ref, dependencies: [torn.length] },
  );

  return (
    <div ref={ref} className="relative hidden origin-bottom desktop:block">
      {/* receipt comes up out of the slot; clipped at the slot line */}
      <div className="absolute bottom-[calc(100%-1.15rem)] left-1/2 w-[19rem] -translate-x-1/2 overflow-hidden px-1 pt-4">
        <div ref={paperRef} className="[filter:drop-shadow(0_0.3rem_0.5rem_rgba(60,35,10,0.18))]">
          <Receipt brew={brew} copy={copy} />
        </div>
      </div>

      {/* torn copies, not clipped, so they can fall */}
      {torn.map(id => (
        <div
          key={id}
          data-torn={id}
          className="pointer-events-none absolute bottom-[calc(100%-1.15rem)] left-1/2 z-30 -ml-[9.5rem] w-[19rem] px-1 [filter:drop-shadow(0_0.5rem_0.8rem_rgba(60,35,10,0.25))]"
        >
          <Receipt brew={brew} copy={copy - 1} />
        </div>
      ))}

      <div className="relative z-10">
        <Printer busy={busy} />
      </div>

      {/* tear-off label, hand-written on the counter */}
      <button
        type="button"
        onClick={tear}
        disabled={busy}
        className="group absolute -left-[9.5rem] bottom-[6.2rem] z-20 flex -rotate-[6deg] items-center gap-1.5 text-[1.35rem] italic text-[#b0542e] transition-transform hover:-rotate-[2deg] disabled:opacity-50"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <span className="inline-block transition-transform group-hover:-translate-x-0.5 group-hover:rotate-[-20deg]" aria-hidden="true">✂</span>
        tear one off
        <svg aria-hidden="true" viewBox="0 0 40 24" className="h-5 w-9 translate-y-1">
          <path d="M2 4 C 14 2, 26 6, 36 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M28 17 L 36 18 L 35 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
