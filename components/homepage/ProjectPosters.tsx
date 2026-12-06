'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Project } from '@/lib/projects';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STYLES: Record<string, { bg: string; fg: string; accent: string; rot: number }> = {
  reroot: { bg: '#1f5c1a', fg: '#f6efdc', accent: '#b7f0a0', rot: -3 },
  'Portfolio Website': { bg: '#f6efdc', fg: '#141414', accent: '#1f5c1a', rot: 2.5 },
  'DJ Y': { bg: '#141414', fg: '#f6efdc', accent: '#ff6fae', rot: 1.5 },
  'OIT Walk-in Tracker': { bg: '#cc0033', fg: '#fff7ef', accent: '#fff7ef', rot: -2 },
  'Coming Soon': { bg: '#c9a77c', fg: '#2b2118', accent: '#2b2118', rot: -1.5 },
};

/** Projects as printed posters on a wall that tilts in 3D as you scroll. */
export default function ProjectPosters({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-wall]',
          { rotateX: 18, rotateY: -14, y: 60 },
          { rotateX: -6, rotateY: 10, y: -40, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
        gsap.from('[data-poster]', {
          y: 120,
          rotate: (i) => (i % 2 ? 14 : -14),
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-6 pb-16 pt-4" style={{ perspective: '1600px' }}>
      <div
        data-wall
        className="grid gap-10 rounded-3xl border border-[var(--border)] p-10 md:grid-cols-3 md:p-14"
        style={{
          transformStyle: 'preserve-3d',
          backgroundColor: 'var(--secondary)',
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0 79px, var(--border) 79px 80px), repeating-linear-gradient(0deg, transparent 0 79px, var(--border) 79px 80px)',
        }}
      >
        {projects.map((p) => (
          <Poster key={p.title} p={p} />
        ))}
      </div>
    </div>
  );
}

function Poster({ p }: { p: Project }) {
  const preview = p.images[0] ?? null;
  const s = STYLES[p.title] ?? STYLES['Coming Soon'];
  return (
    <Link
      href={`/projects#project-${p.number}`}
      data-poster
      className="group relative block"
      style={{ rotate: `${s.rot}deg` }}
      aria-label={`${p.title}: ${p.description}`}
    >
      {/* details card under the poster */}
      <div className="absolute inset-x-3 bottom-0 top-10 rounded-sm bg-[var(--card)] p-4 pt-[62%] shadow-inner">
        <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">{p.description}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {p.tags.slice(0, 4).map((t) => (
            <span key={t} className="font-mono text-[10px] text-[var(--color-accent)]">
              #{t.toLowerCase()}
            </span>
          ))}
        </div>
      </div>

      {/* the poster: peels up on hover */}
      <div
        className="relative aspect-[3/4] origin-top overflow-hidden p-5 shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-out group-hover:[transform:rotateX(38deg)_translateY(-6%)]"
        style={{ backgroundColor: s.bg, color: s.fg }}
      >
        <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.2em] opacity-80">
          <span>no. {p.number}</span>
          <span>{p.comingSoon ? '????' : '2026'}</span>
        </div>
        <h3
          className="mt-3 break-words leading-[0.85]"
          style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: p.title.length > 10 ? '2.6rem' : '3.6rem' }}
        >
          {p.title.toLowerCase()}
        </h3>
        {preview ? (
          <div className="relative mt-4 aspect-[4/3] overflow-hidden" style={{ outline: `2px solid ${s.accent}` }}>
            <Image src={preview} alt="" fill sizes="320px" className="object-cover object-left-top grayscale contrast-125 mix-blend-luminosity" />
          </div>
        ) : (
          <div className="mt-4 flex aspect-[4/3] items-center justify-center border-2 border-dashed font-mono text-xs" style={{ borderColor: s.accent }}>
            {p.comingSoon ? 'in the works' : 'screenshot needed'}
          </div>
        )}
        <p className="absolute bottom-4 left-5 right-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.15em] opacity-75">
          {p.tags.join(' · ') || 'stay tuned'}
        </p>
        {/* fold shading while peeling */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* tape */}
      <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-[#fffbe8]/70 shadow-sm backdrop-blur-[1px]" />
    </Link>
  );
}
