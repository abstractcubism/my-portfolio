'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { LAB_PROJECTS } from './labData';

gsap.registerPlugin(useGSAP);

/** B: big serif index; a preview floats after the cursor on hover. */
export default function HoverList() {
  const ref = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const moveX = useRef<((v: number) => void) | null>(null);
  const moveY = useRef<((v: number) => void) | null>(null);

  useGSAP(
    () => {
      moveX.current = gsap.quickTo(previewRef.current, 'x', { duration: 0.5, ease: 'power3' });
      moveY.current = gsap.quickTo(previewRef.current, 'y', { duration: 0.5, ease: 'power3' });
    },
    { scope: ref }
  );

  useGSAP(
    () => {
      gsap.to(previewRef.current, {
        scale: hovered === null ? 0.6 : 1,
        opacity: hovered === null ? 0 : 1,
        rotate: hovered === null ? -8 : -3,
        duration: 0.4,
        ease: 'power3.out',
      });
    },
    { dependencies: [hovered], scope: ref }
  );

  const onMove = (e: React.MouseEvent) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    moveX.current?.(e.clientX - box.left);
    moveY.current?.(e.clientY - box.top);
  };

  return (
    <div ref={ref} className="relative mx-auto max-w-5xl px-6 py-10" onMouseMove={onMove} onMouseLeave={() => setHovered(null)}>
      {LAB_PROJECTS.map((p, i) => (
        <a
          key={p.title}
          href={p.github ?? '#'}
          onMouseEnter={() => setHovered(p.preview ? i : null)}
          className={`group relative grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-[var(--border)] py-8 last:border-b md:grid-cols-[4rem_1fr_auto] ${
            hovered !== null && hovered !== i ? 'opacity-35' : ''
          } transition-opacity duration-300`}
        >
          <span className="font-mono text-sm text-[var(--color-accent)]">{p.number}</span>
          <div>
            <h3
              className="leading-none transition-transform duration-500 group-hover:translate-x-4"
              style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}
            >
              {p.title}
            </h3>
            <p className="mt-3 max-w-xl text-[var(--muted-foreground)] md:hidden">{p.description}</p>
          </div>
          <div className="hidden flex-wrap justify-end gap-2 md:flex md:max-w-[16rem]">
            {p.tags.slice(0, 4).map((t) => (
              <span key={t} className="font-mono text-xs text-[var(--muted-foreground)]">
                {t}
              </span>
            ))}
          </div>
          <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--color-accent)] transition-all duration-500 group-hover:w-full" />
        </a>
      ))}

      {/* Floating preview */}
      <div
        ref={previewRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[15rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-white p-1.5 opacity-0 shadow-2xl md:block"
      >
        {LAB_PROJECTS.map((p, i) =>
          p.preview ? (
            <Image
              key={p.title}
              src={p.preview}
              alt=""
              fill
              sizes="384px"
              className={`object-cover object-left-top transition-opacity duration-300 ${hovered === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ) : null
        )}
      </div>
    </div>
  );
}
