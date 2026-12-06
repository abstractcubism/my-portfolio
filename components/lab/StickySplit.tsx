'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAB } from './labData';
import Shot from './Shot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 13 · Sticky split: names pinned left, big media scrolls right. */
export default function StickySplit() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-split-panel]').forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        });
        gsap.fromTo(panel.querySelector('[data-split-media]'), { scale: 0.88, opacity: 0.4 }, {
          scale: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top 35%', scrub: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[0.8fr_1.2fr]">
      <div className="hidden md:block">
        <div className="sticky top-28 space-y-2">
          {LAB.map((p, i) => (
            <p
              key={p.title}
              className="origin-left leading-[1.05] transition-all duration-500"
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: active === i ? '3.75rem' : '2rem',
                color: active === i ? 'var(--color-accent)' : 'var(--muted-foreground)',
                opacity: active === i ? 1 : 0.45,
              }}
            >
              {p.title.toLowerCase()}
            </p>
          ))}
          <p className="pt-6 font-mono text-xs text-[var(--muted-foreground)]">{LAB[active].result}</p>
        </div>
      </div>
      <div className="space-y-[18vh] pb-[20vh]">
        {LAB.map((p) => (
          <article key={p.title} data-split-panel>
            <div data-split-media className="overflow-hidden rounded-2xl border border-[var(--border)] shadow-xl">
              <Shot p={p} className="aspect-[16/10] w-full" sizes="(min-width: 768px) 60vw, 100vw" />
            </div>
            <h3 className="mt-5 text-3xl md:hidden" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
              {p.title}
            </h3>
            <p className="mt-4 max-w-lg leading-relaxed text-[var(--muted-foreground)]">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="font-mono text-xs text-[var(--color-accent)]">
                  #{t.toLowerCase()}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
