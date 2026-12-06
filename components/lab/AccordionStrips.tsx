'use client';

import { useState } from 'react';
import { LAB } from './labData';
import Shot from './Shot';

const TINTS = ['#1f5c1a', '#2b2b2b', '#3b2a4f', '#8a1c2b'];

/** 15 · Accordion strips: hover a strip and it stretches open. */
export default function AccordionStrips() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="flex h-[70vh] min-h-[480px] flex-col gap-3 md:flex-row">
        {LAB.map((p, i) => {
          const isOpen = open === i;
          return (
            <button
              key={p.title}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onClick={() => setOpen(i)}
              className="group relative overflow-hidden rounded-2xl text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ flexGrow: isOpen ? 6 : 1, flexBasis: 0, backgroundColor: TINTS[i % TINTS.length] }}
            >
              <div className={`absolute inset-0 transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-25'}`}>
                <Shot p={p} className="h-full w-full" sizes="70vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* collapsed: vertical title */}
              <span
                className={`absolute bottom-6 left-1/2 hidden origin-bottom-left whitespace-nowrap text-white transition-opacity duration-300 md:block ${isOpen ? 'opacity-0' : 'opacity-100'}`}
                style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '2rem', transform: 'rotate(-90deg) translateY(50%)' }}
              >
                {p.title.toLowerCase()}
              </span>
              <span className="absolute left-4 top-4 font-mono text-xs text-white/70">{p.number}</span>

              {/* open: details */}
              <div className={`absolute inset-x-0 bottom-0 p-6 text-white transition-all delay-200 duration-500 md:p-8 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
                <h3 className="leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.25rem,4vw,3.5rem)' }}>
                  {p.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80">{p.description}</p>
                <p className="mt-3 font-mono text-xs text-[#b7f0a0]">{p.tags.join(' · ')}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
