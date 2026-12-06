'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { LAB } from './labData';

gsap.registerPlugin(useGSAP);

/** 4 · Receipt printer: pick a project and it prints out as a receipt. */
export default function ReceiptPrinter() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const p = LAB[i];

  useGSAP(
    () => {
      // paper feeds out of the slot, line by line
      gsap.fromTo('[data-receipt]', { yPercent: -100 }, { yPercent: 0, duration: 1.4, ease: 'steps(14)' });
      gsap.fromTo('[data-line]', { opacity: 0 }, { opacity: 1, duration: 0.01, stagger: 0.09, delay: 0.1 });
    },
    { dependencies: [i], scope: ref, revertOnUpdate: true }
  );

  const date = 'DEC 06 2026';
  return (
    <div ref={ref} className="mx-auto grid max-w-5xl items-start gap-10 px-6 md:grid-cols-[1fr_auto]">
      <div className="space-y-2 pt-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">select an order</p>
        {LAB.map((x, k) => (
          <button
            key={x.title}
            onClick={() => setI(k)}
            className={`block w-full border-b border-[var(--border)] py-3 text-left transition-colors ${k === i ? 'text-[var(--color-accent)]' : 'text-[var(--foreground)] hover:text-[var(--color-accent)]'}`}
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '2rem' }}
          >
            <span className="mr-3 font-mono text-xs not-italic">{x.number}</span>
            {x.title}
          </button>
        ))}
      </div>

      {/* printer */}
      <div className="relative w-[min(340px,86vw)]">
        <div className="relative z-10 h-16 rounded-t-2xl bg-neutral-800 shadow-lg">
          <span className="absolute right-4 top-4 h-2 w-2 animate-pulse rounded-full bg-[#28c840]" />
          <span className="absolute inset-x-6 bottom-3 h-1.5 rounded-full bg-black" />
        </div>
        <div className="relative mx-6 -mt-3 overflow-hidden pt-3">
          <div
            data-receipt
            key={p.title}
            className="bg-white px-6 pb-10 pt-6 font-mono text-[12px] leading-relaxed text-neutral-800 shadow-md"
            style={{
              maskImage: 'linear-gradient(to bottom, black calc(100% - 10px), transparent calc(100% - 10px)), conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 14px 100%',
            }}
          >
            <p data-line className="text-center text-sm font-bold tracking-[0.2em]">LEAH&apos;S BUILDS</p>
            <p data-line className="text-center text-[10px]">new brunswick, nj · {date}</p>
            <p data-line className="my-2 border-t border-dashed border-neutral-400" />
            <p data-line className="font-bold uppercase">order #{p.number} · {p.title}</p>
            <p data-line className="mb-2 text-[11px] text-neutral-500">{p.description}</p>
            {p.tags.map((t) => (
              <p data-line key={t} className="flex justify-between">
                <span>1 × {t}</span>
                <span>✓</span>
              </p>
            ))}
            <p data-line className="my-2 border-t border-dashed border-neutral-400" />
            <p data-line className="flex justify-between font-bold">
              <span>TOTAL</span>
              <span className="text-right text-[var(--color-accent)]">{p.result}</span>
            </p>
            <p data-line className="my-2 border-t border-dashed border-neutral-400" />
            <p data-line className="text-center text-[10px]">thank you for visiting!</p>
            {p.github && (
              <a data-line href={p.github} target="_blank" rel="noopener noreferrer" className="mt-2 block text-center text-[10px] underline">
                view source ↗
              </a>
            )}
            <p data-line className="mt-3 text-center tracking-[0.3em]">||| || ||| | ||</p>
          </div>
        </div>
      </div>
    </div>
  );
}
