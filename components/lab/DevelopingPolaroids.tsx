'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB } from './labData';
import { hand } from './fonts';
import Shot from './Shot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ROT = [-4, 3, -2, 5];

/** 17 · Developing polaroids: shots start blank and develop as you scroll. */
export default function DevelopingPolaroids() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-polaroid]').forEach((card) => {
          const film = card.querySelector('[data-film]');
          const veil = card.querySelector('[data-veil]');
          const caption = card.querySelector('[data-caption]');
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 85%', end: 'top 25%', scrub: 0.8 } });
          tl.fromTo(film, { filter: 'blur(6px) saturate(0) brightness(1.6) contrast(0.6) sepia(0.4)' }, { filter: 'blur(0px) saturate(1) brightness(1) contrast(1) sepia(0)', ease: 'power1.in' }, 0)
            .fromTo(veil, { opacity: 0.95 }, { opacity: 0, ease: 'power2.in' }, 0)
            .fromTo(caption, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none' }, 0.5);
          gsap.from(card, { y: 80, rotate: 0, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: card, start: 'top 95%' } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`mx-auto grid max-w-5xl gap-x-10 gap-y-16 px-6 sm:grid-cols-2 ${hand.className}`}>
      {LAB.map((p, i) => (
        <a
          key={p.title}
          href={`/projects#project-${p.number}`}
          data-polaroid
          className="group block bg-white p-4 pb-16 shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-0"
          style={{ rotate: `${ROT[i % ROT.length]}deg`, marginTop: i % 2 ? '4rem' : 0 }}
        >
          <div className="relative">
            <div data-film>
              <Shot p={p} className="aspect-square w-full" sizes="(min-width: 640px) 40vw, 90vw" />
            </div>
            <div data-veil className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#3a3f44] via-[#5d5a52] to-[#8b8577] opacity-0 mix-blend-multiply" />
          </div>
          <div data-caption className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl text-neutral-800">{p.title.toLowerCase()}</span>
            <span className="text-lg text-neutral-500">{p.result}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
