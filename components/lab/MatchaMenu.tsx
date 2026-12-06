'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB } from './labData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DRINK: Record<string, string> = {
  reroot: 'iced matcha latte',
  'Portfolio Website': 'mango matcha',
  'DJ Y': 'hojicha w/ oat',
  'OIT Walk-in Tracker': 'ceremonial shot',
};

/** 5 · Matcha menu: projects as drinks on a café board. */
export default function MatchaMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(0);

  useGSAP(
    () => {
      gsap.from('[data-menu-item]', {
        opacity: 0,
        x: -20,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    },
    { scope: ref }
  );

  const p = LAB[hover];
  return (
    <div ref={ref} className="mx-auto max-w-5xl px-6">
      <div className="relative grid gap-10 rounded-[28px] border-[10px] border-[#6b4f3a] bg-[#1f2d24] p-8 text-[#f3efe2] shadow-2xl md:grid-cols-[1.4fr_1fr] md:p-12">
        <div>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-[#b7d9a8]">~ today&apos;s menu ~</p>
          <h3 className="mb-8 text-center leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '3.25rem' }}>
            the leah café
          </h3>
          {LAB.map((x, k) => (
            <button
              key={x.title}
              data-menu-item
              onMouseEnter={() => setHover(k)}
              onFocus={() => setHover(k)}
              className={`mb-5 block w-full text-left transition-opacity ${hover === k ? 'opacity-100' : 'opacity-70'}`}
            >
              <div className="flex items-baseline gap-3">
                <span className="text-2xl" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  {x.title.toLowerCase()}
                </span>
                {k === 0 && <span className="rotate-[-4deg] rounded-full bg-[#b7d9a8] px-2 py-0.5 font-mono text-[9px] uppercase text-[#1f2d24]">house special</span>}
                <span className="flex-1 translate-y-[-4px] border-b-2 border-dotted border-[#f3efe2]/30" />
                <span className="font-mono text-xs text-[#b7d9a8]">{x.result}</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[#f3efe2]/60">
                {DRINK[x.title]} · {x.tags.join(', ').toLowerCase()}
              </p>
            </button>
          ))}
        </div>

        {/* the cup */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative h-44 w-36">
            <div className="absolute inset-0 overflow-hidden rounded-b-[38px] rounded-t-md border-4 border-[#f3efe2]/80">
              <div
                key={p.title}
                className="absolute inset-x-0 bottom-0 animate-[fill_1.1s_ease-out_forwards] bg-gradient-to-t from-[#4d7c2c] to-[#9cc46b]"
                style={{ height: '0%' }}
              />
              <div className="absolute inset-x-0 top-[22%] h-3 bg-white/40 blur-[2px]" />
            </div>
            <div className="absolute -right-7 top-8 h-16 w-10 rounded-r-full border-4 border-l-0 border-[#f3efe2]/80" />
            <span className="absolute -top-6 left-1/2 h-8 w-1 -translate-x-1/2 rotate-[8deg] rounded bg-[#f3efe2]/60" />
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-[#b7d9a8]">{DRINK[p.title]}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#f3efe2]/80">{p.description}</p>
        </div>
      </div>
      <style>{`@keyframes fill { from { height: 0% } to { height: 72% } }`}</style>
    </div>
  );
}
