'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import StringLights from '@/components/night/StringLights';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PROJECTS, type Project } from '@/lib/projects';
import { hand } from './handFont';

gsap.registerPlugin(useGSAP);

/** one-line outcome shown on the menu's price line */
const RESULT: Record<string, string> = {
  reroot: 'top 5 @ techstart 2026',
  'OIT Walk-in Tracker': 'used at rutgers oit',
  'Portfolio Website': "you're looking at it",
  'Minecraft Server': 'hosted on oracle cloud',
};

// every real project, highlighted ones first; ones without a screenshot get a placeholder
const REAL = PROJECTS.filter((p) => !p.comingSoon);
const GROUPS = [
  { label: 'highlights', items: REAL.filter((p) => p.highlighted) },
  { label: 'more projects', items: REAL.filter((p) => !p.highlighted) },
];
const ITEMS = GROUPS.flatMap((g) => g.items);

function Shot({ p }: { p: Project }) {
  const src = p.images[0];
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
      {src ? (
        <Image src={src} alt={`${p.title} ${p.illustration ? 'illustration' : 'screenshot'}`} fill sizes="22rem" className="object-cover object-left-top" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-center">
          <span className="text-4xl text-[#4d7c2c]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            {p.title.split(' ').map((w) => w[0]).join('').toLowerCase()}
          </span>
          <span className="font-mono text-[0.625rem] text-neutral-500">preview coming soon</span>
        </div>
      )}
    </div>
  );
}

/** Café menu board; picking an item develops its polaroid preview. */
export default function ProjectsMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const p = ITEMS[active];

  // every switch: polaroid drops in on its clip, then the film develops
  useGSAP(
    () => {
      if (!window.matchMedia(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`).matches) return;
      // quick swap: short drop, ~0.5s develop, caption right behind it
      gsap
        .timeline()
        .fromTo('[data-pol]', { y: -16, rotate: -6, opacity: 0 }, { y: 0, rotate: -3, opacity: 1, duration: 0.3, ease: 'back.out(1.6)' })
        .fromTo(
          '[data-pol-film]',
          { filter: 'blur(3px) saturate(0.2) brightness(1.3) sepia(0.3)' },
          { filter: 'blur(0px) saturate(1) brightness(1) sepia(0)', duration: 0.5, ease: 'power2.out' },
          0.05
        )
        .fromTo('[data-pol-veil]', { opacity: 0.6 }, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.05)
        .fromTo('[data-pol-caption]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.35, ease: 'power2.out' }, 0.1);
    },
    { dependencies: [active], scope: ref, revertOnUpdate: true }
  );

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-6">
      <div data-board className="relative grid gap-10 rounded-[1.75rem] border-[0.625rem] border-[#6b4f3a] bg-[#1f2d24] p-8 text-[#f3efe2] shadow-2xl md:grid-cols-[1.25fr_1fr] md:p-10">
        <StringLights className="-top-[1.6rem] left-[2%] right-[2%] z-10 h-[2.6rem]" bulbs={18} sag={0.6} swags={1} />
        {/* menu */}
        <div>
          <p className="text-center font-mono text-[0.6875rem] uppercase tracking-[0.35em] text-[#b7d9a8]">~ today&apos;s menu ~</p>
          <h2 className="mb-5 text-center leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '3.5rem' }}>
            projects
          </h2>
          <div role="tablist" aria-label="Projects">
            {GROUPS.map((g, gi) => (
              <div key={g.label} role="presentation" className={gi ? 'mt-5' : ''}>
                <p aria-hidden className="mb-2.5 flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-[0.25em] text-[#b7d9a8]">
                  {g.label}
                  <span className="h-px flex-1 bg-[#b7d9a8]/30" />
                </p>
                {g.items.map((x) => {
                  const k = ITEMS.indexOf(x);
                  return (
                    <motion.button
                      key={x.title}
                      type="button"
                      role="tab"
                      aria-selected={active === k}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: k * 0.1, ease: 'easeOut' }}
                      onMouseEnter={() => setActive(k)}
                      onFocus={() => setActive(k)}
                      onClick={() => setActive(k)}
                      className={`${x.highlighted ? 'mb-3.5' : 'mb-2'} block w-full cursor-pointer text-left ${active === k ? '' : '[&>*]:opacity-60 hover:[&>*]:opacity-90'}`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span className={x.highlighted ? 'text-2xl' : 'text-lg'} style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                          {x.title.toLowerCase()}
                        </span>
                        <span className="flex-1 translate-y-[-0.25rem] border-b-2 border-dotted border-[#f3efe2]/30" />
                        <span className="font-mono text-xs text-[#b7d9a8]">{RESULT[x.title]}</span>
                      </div>
                      {x.highlighted && (
                        <p className="mt-1 font-mono text-[0.6875rem] text-[#f3efe2]/60">{x.tags.join(', ').toLowerCase()}</p>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="font-mono text-[0.625rem] text-[#f3efe2]/45">hover or tap an item for a preview</p>
            <Link href="/projects" className="font-mono text-xs text-[#b7d9a8] underline-offset-4 hover:underline">
              all projects →
            </Link>
          </div>
        </div>

        {/* polaroid preview, clipped to the board */}
        <div className={`relative flex flex-col items-center justify-center pt-6 ${hand.className}`}>
          <span className="absolute left-1/2 top-0 z-20 h-12 w-4 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#c79b6d] to-[#8a6440] shadow-md" />
          <div
            key={p.title}
            data-pol
            className="w-full max-w-[22rem] bg-white p-3.5 pb-4 text-neutral-800 shadow-[0_0.875rem_2.5rem_rgba(0,0,0,0.45)]"
            style={{ rotate: '-3deg' }}
          >
            <div className="relative">
              <div data-pol-film>
                <Shot p={p} />
              </div>
              <div data-pol-veil className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#3a3f44] via-[#5d5a52] to-[#8b8577] opacity-0 mix-blend-multiply" />
            </div>
            {/* fixed height so the board never resizes between projects */}
            <div data-pol-caption className="mt-3 h-[8.5rem] overflow-hidden">
              <div className="flex items-center justify-between gap-3">
                <span className="text-3xl leading-none">{p.title.toLowerCase()}</span>
              </div>
              <p className="mt-2 line-clamp-3 font-sans text-[0.8125rem] leading-snug text-neutral-600">{p.description}</p>
            </div>
          </div>
          <Link
            href={`/projects#project-${p.number}`}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#b7d9a8] px-5 py-2 font-mono text-xs text-[#1f2d24] transition-transform hover:-translate-y-0.5"
          >
            view {p.title.toLowerCase()} →
          </Link>
        </div>
      </div>
    </div>
  );
}
