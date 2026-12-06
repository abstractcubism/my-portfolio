'use client';

import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB } from './labData';
import { hand } from './fonts';
import Shot from './Shot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Card positions in % of the board (x = center, y = pin).
const POS = [
  { x: 22, y: 14, rot: -4 },
  { x: 74, y: 10, rot: 3 },
  { x: 30, y: 56, rot: 2 },
  { x: 76, y: 54, rot: -3 },
];

// Group tags into "themes" so strings connect related work.
const THEME = (t: string) => {
  const s = t.toLowerCase();
  if (['openai', 'mcp', 'llms', 'ai'].some((k) => s.includes(k))) return 'AI';
  if (['python', 'flask'].some((k) => s.includes(k))) return 'Python';
  if (['react', 'next', 'typescript', 'tailwind', 'gsap', 'javascript'].some((k) => s.includes(k))) return 'Web';
  if (['spotify', 'last.fm'].some((k) => s.includes(k))) return 'APIs';
  return null;
};

/** 18 · Detective board: cork, pins, and red string between projects that share tech. */
export default function DetectiveBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState<string | null>(null);

  const themes = useMemo(() => LAB.map((p) => new Set(p.tags.map(THEME).filter(Boolean) as string[])), []);
  const strings = useMemo(() => {
    const out: { a: number; b: number; theme: string }[] = [];
    for (let a = 0; a < LAB.length; a++)
      for (let b = a + 1; b < LAB.length; b++)
        themes[a].forEach((t) => themes[b].has(t) && out.push({ a, b, theme: t }));
    return out;
  }, [themes]);
  const allThemes = Array.from(new Set(strings.map((s) => s.theme)));

  useGSAP(
    () => {
      gsap.from('[data-string]', { opacity: 0, duration: 0.6, stagger: 0.12, delay: 0.5, scrollTrigger: { trigger: ref.current, start: 'top 60%' } });
      gsap.from('[data-card]', { y: -40, opacity: 0, rotate: 0, stagger: 0.12, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: ref.current, start: 'top 70%' } });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`mx-auto max-w-6xl px-6 ${hand.className}`}>
      <div className="mb-4 flex flex-wrap items-center gap-2 font-sans">
        <span className="font-mono text-xs text-[var(--muted-foreground)]">follow the string:</span>
        {allThemes.map((t) => (
          <button
            key={t}
            onMouseEnter={() => setFocus(t)}
            onMouseLeave={() => setFocus(null)}
            onFocus={() => setFocus(t)}
            onBlur={() => setFocus(null)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${focus === t ? 'border-[#b91c1c] bg-[#b91c1c] text-white' : 'border-[var(--border)] text-[var(--muted-foreground)]'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-[12px] border-[#7a5a3c] shadow-2xl"
        style={{
          backgroundColor: '#c49a6c',
          backgroundImage:
            'radial-gradient(rgba(90,55,20,0.35) 1px, transparent 1.5px), radial-gradient(rgba(255,240,210,0.25) 1px, transparent 1.5px)',
          backgroundSize: '7px 7px, 11px 11px',
          backgroundPosition: '0 0, 3px 5px',
        }}
      >
        {/* strings */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-20 h-full w-full">
          {strings.map((s, i) => {
            const A = POS[s.a], B = POS[s.b];
            const off = (i % 3) * 1.5;
            const sag = 8 + off;
            const d = `M ${A.x} ${A.y + off * 0.3} Q ${(A.x + B.x) / 2} ${Math.max(A.y, B.y) + sag} ${B.x} ${B.y + off * 0.3}`;
            const dim = focus && focus !== s.theme;
            return (
              <path
                key={i}
                data-string
                d={d}
                fill="none"
                stroke="#b91c1c"
                vectorEffect="non-scaling-stroke"
                style={{ opacity: dim ? 0.15 : 0.9, transition: 'opacity .3s, stroke-width .3s', strokeWidth: focus === s.theme ? 3 : 2 }}
              />
            );
          })}
        </svg>

        {/* cards */}
        {LAB.map((p, i) => {
          const pos = POS[i % POS.length];
          const lit = !focus || themes[i].has(focus);
          return (
            <a
              key={p.title}
              href={`/projects#project-${p.number}`}
              data-card
              className="absolute z-10 w-[24%] -translate-x-1/2 bg-[#fffdf6] p-2 pb-3 shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:z-30 hover:scale-105"
              style={{ left: `${pos.x}%`, top: `${pos.y}%`, rotate: `${pos.rot}deg`, opacity: lit ? 1 : 0.45 }}
            >
              <span className="absolute -top-2 left-1/2 z-30 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#ef4444] to-[#7f1d1d] shadow-md" />
              <Shot p={p} className="aspect-[4/3] w-full" sizes="280px" />
              <p className="mt-1.5 text-2xl leading-none text-neutral-800">{p.title.toLowerCase()}</p>
              <p className="text-base leading-tight text-[#b91c1c]">{p.result}</p>
            </a>
          );
        })}

        {/* sticky note */}
        <div className="absolute bottom-[6%] left-[52%] z-10 w-[16%] rotate-[4deg] bg-[#fde68a] p-3 text-lg leading-tight text-neutral-800 shadow-md">
          suspect: <br /> really likes AI + React
        </div>
      </div>
    </div>
  );
}
