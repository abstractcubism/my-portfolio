'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB } from './labData';
import { hand } from './fonts';
import Shot from './Shot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DRINK: Record<string, string> = {
  reroot: 'iced matcha latte',
  'Portfolio Website': 'mango matcha',
  'DJ Y': 'hojicha w/ oat',
  'OIT Walk-in Tracker': 'ceremonial shot',
};

/** 5 + 17 · Café menu board; the hovered "drink" develops as a polaroid preview. */
export default function MenuPolaroid() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const p = LAB[active];

  // every switch: polaroid drops in on its clip, then the film develops
  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      gsap
        .timeline()
        .fromTo('[data-pol]', { y: -40, rotate: -10, opacity: 0 }, { y: 0, rotate: -3, opacity: 1, duration: 0.55, ease: 'back.out(1.8)' })
        .fromTo(
          '[data-pol-film]',
          { filter: 'blur(6px) saturate(0) brightness(1.6) contrast(0.6) sepia(0.4)' },
          { filter: 'blur(0px) saturate(1) brightness(1) contrast(1) sepia(0)', duration: 1.6, ease: 'power1.in' },
          0.2
        )
        .fromTo('[data-pol-veil]', { opacity: 0.95 }, { opacity: 0, duration: 1.4, ease: 'power2.in' }, 0.2)
        .fromTo('[data-pol-caption]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power2.out' }, 1.0);
    },
    { dependencies: [active], scope: ref, revertOnUpdate: true }
  );

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-6">
      <div className="relative grid gap-10 rounded-[28px] border-[10px] border-[#6b4f3a] bg-[#1f2d24] p-8 text-[#f3efe2] shadow-2xl md:grid-cols-[1.25fr_1fr] md:p-12">
        {/* menu */}
        <div>
          <p className="text-center font-mono text-[0.6875rem] uppercase tracking-[0.35em] text-[#b7d9a8]">~ today&apos;s menu ~</p>
          <h3 className="mb-8 text-center leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '3.25rem' }}>
            the leah café
          </h3>
          {LAB.map((x, k) => (
            <motion.a
              key={x.title}
              href={`/projects#project-${x.number}`}
              data-menu-item
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: k * 0.1, ease: 'easeOut' }}
              onMouseEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              className={`mb-5 block w-full text-left ${active === k ? '' : '[&>*]:opacity-60 hover:[&>*]:opacity-90'}`}
            >
              <div className="flex items-baseline gap-3">
                <span className="text-2xl" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  {x.title.toLowerCase()}
                </span>
                {k === 0 && (
                  <span className="rotate-[-4deg] rounded-full bg-[#b7d9a8] px-2 py-0.5 font-mono text-[0.5625rem] uppercase text-[#1f2d24]">house special</span>
                )}
                <span className="flex-1 translate-y-[-0.25rem] border-b-2 border-dotted border-[#f3efe2]/30" />
                <span className="font-mono text-xs text-[#b7d9a8]">{x.result}</span>
              </div>
              <p className="mt-1 font-mono text-[0.6875rem] text-[#f3efe2]/60">
                {DRINK[x.title]} · {x.tags.join(', ').toLowerCase()}
              </p>
            </motion.a>
          ))}
          <p className="mt-8 font-mono text-[0.625rem] text-[#f3efe2]/45">hover a drink for a preview · click to read more</p>
        </div>

        {/* polaroid preview, clipped to the board */}
        <div className={`relative flex items-center justify-center pt-6 ${hand.className}`}>
          <span className="absolute left-1/2 top-0 z-20 h-12 w-4 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#c79b6d] to-[#8a6440] shadow-md" />
          <a
            key={p.title}
            href={`/projects#project-${p.number}`}
            data-pol
            className="block w-full max-w-[22rem] bg-white p-3.5 pb-4 text-neutral-800 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
            style={{ rotate: '-3deg' }}
          >
            <div className="relative">
              <div data-pol-film>
                <Shot p={p} className="aspect-[4/3] w-full" sizes="352px" />
              </div>
              <div data-pol-veil className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#3a3f44] via-[#5d5a52] to-[#8b8577] opacity-0 mix-blend-multiply" />
            </div>
            <div data-pol-caption className="mt-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-3xl leading-none">{p.title.toLowerCase()}</span>
                <span className="text-right text-lg leading-none text-[#4d7c2c]">{DRINK[p.title]}</span>
              </div>
              <p className="mt-2 font-sans text-[0.8125rem] leading-snug text-neutral-600">{p.description}</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
