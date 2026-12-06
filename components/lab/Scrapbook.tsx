'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB, type LabProject } from './labData';
import { hand } from './fonts';
import Shot from './Shot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const paper: React.CSSProperties = {
  backgroundColor: '#fbf6e9',
  backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 27px, rgba(80,120,200,0.18) 27px 28px)',
};

/** 2 · Scrapbook: an open notebook; scrolling turns the page to the next project. */
export default function Scrapbook() {
  const ref = useRef<HTMLDivElement>(null);
  const n = LAB.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const sheets = gsap.utils.toArray<HTMLElement>('[data-sheet]');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: 'top top', end: `+=${n * 70}%`, pin: true, scrub: 0.6 },
        });
        sheets.forEach((sheet, k) => {
          tl.to(sheet, { rotateY: -180, duration: 1, ease: 'power1.inOut' }, k * 1.2 + 0.3);
          tl.set(sheet, { zIndex: 100 + k }, k * 1.2 + 0.8);
        });
        tl.to({}, { duration: 0.4 });
        // doodles draw themselves
        gsap.utils.toArray<SVGPathElement>('[data-doodle]').forEach((path) => {
          const len = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: ref.current, start: 'top 60%' } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`flex h-screen items-center justify-center px-6 ${hand.className}`}>
      <div className="relative aspect-[2/1.3] w-[min(1000px,92vw)]" style={{ perspective: '2200px' }}>
        {/* cover edge + spine */}
        <div className="absolute -inset-3 rounded-xl bg-[#6b4f3a] shadow-2xl" />
        <div className="absolute inset-y-0 left-1/2 z-[300] w-6 -translate-x-1/2 bg-gradient-to-r from-black/0 via-black/15 to-black/0" />

        {/* base pages */}
        <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-md" style={paper}>
          <LeftPage p={LAB[0]} />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-md" style={paper}>
          <RightPage p={LAB[n - 1]} />
        </div>

        {/* turning sheets */}
        {LAB.slice(0, -1).map((p, k) => (
          <div
            key={p.title}
            data-sheet
            className="absolute inset-y-0 right-0 w-1/2 origin-left"
            style={{ transformStyle: 'preserve-3d', zIndex: n - k }}
          >
            <div className="absolute inset-0 rounded-r-md [backface-visibility:hidden]" style={paper}>
              <RightPage p={p} />
            </div>
            <div className="absolute inset-0 rounded-l-md [backface-visibility:hidden] [transform:rotateY(180deg)]" style={paper}>
              <LeftPage p={LAB[k + 1]} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeftPage({ p }: { p: LabProject }) {
  return (
    <div className="relative h-full p-[7%]">
      <div className="relative mt-4 rotate-[-3deg] bg-white p-2 pb-8 shadow-md">
        <Shot p={p} className="aspect-[4/3] w-full" />
        <span className="absolute bottom-1.5 left-3 text-lg text-neutral-600">{p.title.toLowerCase()} :)</span>
        <span className="absolute -top-3 left-6 h-6 w-20 rotate-[-8deg] bg-[#f3e3a8]/80" />
        <span className="absolute -top-3 right-6 h-6 w-20 rotate-[10deg] bg-[#f3e3a8]/80" />
      </div>
      <p className="mt-6 rotate-[-2deg] text-2xl text-[#2f5fb3]">↑ {p.notes[0]}</p>
      <svg viewBox="0 0 120 60" className="absolute bottom-[8%] right-[8%] h-16 w-32 text-[var(--color-accent)]" fill="none">
        <path data-doodle d="M5 50 C 30 10, 70 10, 110 30 M100 20 L110 30 L98 36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function RightPage({ p }: { p: LabProject }) {
  return (
    <div className="relative h-full p-[7%] pl-[10%]">
      <span className="font-mono text-xs text-[var(--muted-foreground)]">no. {p.number}</span>
      <h3 className="mt-1 leading-none text-[var(--foreground)]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2rem,4vw,3.25rem)' }}>
        {p.title}
      </h3>
      <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-700">{p.description}</p>
      <ul className="mt-4 space-y-1 text-xl text-[#2f5fb3]">
        {p.notes.slice(1).map((n) => (
          <li key={n}>• {n}</li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.map((t, i) => (
          <span key={t} className="rounded-sm bg-[var(--color-accent-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-accent)]" style={{ rotate: `${(i % 3) - 1}deg` }}>
            {t}
          </span>
        ))}
      </div>
      <p className="absolute bottom-[8%] right-[8%] rotate-[-4deg] rounded-full border-2 border-[#c2410c] px-3 py-1 text-xl text-[#c2410c]">{p.result}</p>
    </div>
  );
}
