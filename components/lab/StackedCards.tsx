'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { LAB_PROJECTS } from './labData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A: each card sticks; the next one slides over it while it shrinks back. */
export default function StackedCards() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.firstElementChild, {
            scale: 0.9,
            opacity: 0.45,
            filter: 'blur(2px)',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="mx-auto max-w-5xl px-6 pb-[20vh]">
      {LAB_PROJECTS.map((p, i) => (
        <div key={p.title} data-stack-card className="sticky top-[12vh] h-[76vh] py-3" style={{ zIndex: i + 1 }}>
          <article
            className={`flex h-full origin-top flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-[0_-10px_40px_rgba(0,0,0,0.06)] md:flex-row ${
              p.comingSoon ? 'opacity-70' : ''
            }`}
          >
            <div className="flex flex-col justify-between gap-6 p-7 md:w-[42%] md:p-10">
              <div>
                <span className="font-mono text-5xl font-bold text-[var(--color-accent)] opacity-25">{p.number}</span>
                <h3
                  className="mt-4 leading-none"
                  style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-[var(--muted-foreground)]">{p.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-[var(--color-accent-muted)] px-3 py-1 font-mono text-xs text-[var(--color-accent)]">
                    {t}
                  </span>
                ))}
                {p.github && <FaGithub className="ml-auto h-5 w-5 text-[var(--muted-foreground)]" />}
                {p.live && <FaExternalLinkAlt className="h-4 w-4 text-[var(--muted-foreground)]" />}
              </div>
            </div>
            <div className="relative flex-1 bg-[var(--muted)]">
              {p.preview ? (
                <Image src={p.preview} alt={`${p.title} preview`} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-left-top" />
              ) : (
                <div className="flex h-full items-center justify-center font-mono text-sm text-[var(--muted-foreground)]">
                  generating description...
                </div>
              )}
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
