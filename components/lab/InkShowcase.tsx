'use client';

import { useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB_PROJECTS, type LabProject } from './labData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** C: alternating rows; previews develop in with a ragged ink-wash edge. */
export default function InkShowcase() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-28 px-6 py-10">
      {LAB_PROJECTS.map((p, i) => (
        <InkRow key={p.title} p={p} flip={i % 2 === 1} />
      ))}
    </div>
  );
}

function InkRow({ p, flip }: { p: LabProject; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, '');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 70%' } });
        // Ink wash: the masked shape grows while its displaced edge settles.
        tl.fromTo(`#ink-shape-${uid}`, { attr: { r: 0 } }, { attr: { r: 1.1 }, duration: 1.8, ease: 'power2.inOut' }, 0)
          .fromTo(`#ink-disp-${uid}`, { attr: { scale: 0.35 } }, { attr: { scale: 0.04 }, duration: 2, ease: 'power2.out' }, 0)
          // "Liquify" title from the Hyewon pen.
          .fromTo(`#liq-${uid}`, { attr: { scale: 60 } }, { attr: { scale: 0 }, duration: 1.6, ease: 'power4.out' }, 0.2)
          .fromTo('[data-ink-text]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power4.out' }, 0.3);
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`grid items-center gap-10 md:grid-cols-[1.35fr_1fr] ${flip ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <div className="relative aspect-[16/10] w-full">
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <filter id={`ink-${uid}`} x="-20%" y="-20%" width="140%" height="140%" filterUnits="objectBoundingBox" primitiveUnits="objectBoundingBox">
              <feTurbulence type="fractalNoise" baseFrequency="4" numOctaves="4" seed="3" result="noise" />
              <feDisplacementMap id={`ink-disp-${uid}`} in="SourceGraphic" in2="noise" scale="0.04" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <mask id={`ink-mask-${uid}`} maskContentUnits="objectBoundingBox">
              <circle id={`ink-shape-${uid}`} cx={flip ? 0.85 : 0.15} cy="0.5" r="1.1" fill="white" filter={`url(#ink-${uid})`} />
            </mask>
          </defs>
          {p.preview ? (
            <image href={p.preview} x="0" y="0" width="1" height="1" preserveAspectRatio="xMinYMin slice" mask={`url(#ink-mask-${uid})`} />
          ) : (
            <rect x="0" y="0" width="1" height="1" fill="var(--muted)" mask={`url(#ink-mask-${uid})`} />
          )}
        </svg>
      </div>

      <div>
        <svg className="absolute h-0 w-0" aria-hidden>
          <filter id={`liquify-${uid}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="2" result="n" />
            <feDisplacementMap id={`liq-${uid}`} in="SourceGraphic" in2="n" scale="0" />
          </filter>
        </svg>
        <span data-ink-text className="font-mono text-sm text-[var(--color-accent)]">
          {p.number}
        </span>
        <h3
          className="mt-2 leading-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(2.75rem, 5vw, 4.5rem)',
            filter: `url(#liquify-${uid})`,
          }}
        >
          {p.title}
        </h3>
        <p data-ink-text className="mt-4 leading-relaxed text-[var(--muted-foreground)]">
          {p.description}
        </p>
        <div data-ink-text className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-[var(--color-accent-muted)] px-3 py-1 font-mono text-xs text-[var(--color-accent)]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
