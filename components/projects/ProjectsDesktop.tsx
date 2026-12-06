'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { PROJECTS, type Project } from '@/lib/projects';

const LAYOUT = [
  { left: '3%', top: '9%', rot: -2 },
  { left: '36%', top: '6%', rot: 1.5 },
  { left: '68%', top: '10%', rot: -1 },
  { left: '14%', top: '50%', rot: 2 },
  { left: '50%', top: '47%', rot: -2.5 },
];

const FILE_NAMES: Record<string, string> = {
  reroot: 'reroot.app',
  'Portfolio Website': 'leahhami.dev',
  'DJ Y': 'dj-y.mcp',
  'OIT Walk-in Tracker': 'walkins.js',
  'Coming Soon': 'untitled.tmp',
};

/** A little desktop. Drag the windows around; open one to full size. */
export default function ProjectsDesktop() {
  const deskRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(PROJECTS.map((_, i) => i));
  const [open, setOpen] = useState<number | null>(null);

  const focus = (i: number) => setOrder((o) => [...o.filter((x) => x !== i), i]);

  return (
    <div className="mx-auto max-w-6xl px-6">
      <div
        ref={deskRef}
        className="relative h-[78vh] min-h-[560px] overflow-hidden rounded-3xl border border-[var(--border)]"
        style={{
          backgroundColor: 'var(--secondary)',
          backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      >
        {/* menu bar */}
        <div className="absolute inset-x-0 top-0 z-[60] flex h-8 items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/80 px-4 font-mono text-[11px] text-[var(--muted-foreground)] backdrop-blur">
          <span>leah&apos;s desktop</span>
          <span>projects · {PROJECTS.length} items</span>
        </div>

        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.title}
            drag={!reduce}
            dragConstraints={deskRef}
            dragMomentum={false}
            dragElastic={0.05}
            onPointerDown={() => focus(i)}
            initial={reduce ? false : { opacity: 0, scale: 0.85, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: i * 0.12 }}
            whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
            className="absolute w-[min(19rem,70%)] cursor-grab"
            style={{ left: LAYOUT[i % LAYOUT.length].left, top: LAYOUT[i % LAYOUT.length].top, rotate: LAYOUT[i % LAYOUT.length].rot, zIndex: 10 + order.indexOf(i) }}
          >
            <Window p={p} onOpen={() => setOpen(i)} />
          </motion.div>
        ))}

        {/* dock */}
        <div className="absolute bottom-4 left-1/2 z-[60] flex -translate-x-1/2 gap-2 rounded-2xl border border-[var(--border)] bg-[var(--background)]/85 px-3 py-2 backdrop-blur">
          {PROJECTS.map((p, i) => (
            <button
              key={p.title}
              onClick={() => setOpen(i)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] font-mono text-xs text-[var(--color-accent)] transition-transform hover:-translate-y-1.5"
              title={p.title}
            >
              {p.number}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {open !== null && (
            <motion.div
              className="absolute inset-0 z-[80] flex items-center justify-center bg-black/20 p-6 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
            >
              <motion.div
                initial={{ scale: 0.6, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.7, opacity: 0, y: 30 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                className="w-full max-w-3xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Window p={PROJECTS[open]} expanded onClose={() => setOpen(null)} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-center font-mono text-xs text-[var(--muted-foreground)]">drag the windows · double-click or use the dock to open</p>
    </div>
  );
}

function Window({ p, expanded, onOpen, onClose }: { p: Project; expanded?: boolean; onOpen?: () => void; onClose?: () => void }) {
  const preview = p.images[0] ?? null;
  return (
    <div
      onDoubleClick={onOpen}
      className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-[0_18px_50px_rgba(0,0,0,0.14)]"
    >
      <div className="flex h-9 items-center gap-2 border-b border-[var(--border)] bg-[var(--background)] px-3">
        <button
          aria-label={expanded ? 'Close' : 'Open'}
          onClick={(e) => {
            e.stopPropagation();
            if (expanded) onClose?.();
            else onOpen?.();
          }}
          className="h-3 w-3 rounded-full bg-[#ff5f57]"
        />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <button
          aria-label="Open"
          onClick={(e) => {
            e.stopPropagation();
            onOpen?.();
          }}
          className="h-3 w-3 rounded-full bg-[#28c840]"
        />
        <span className="ml-2 font-mono text-[11px] text-[var(--muted-foreground)]">{FILE_NAMES[p.title] ?? p.title}</span>
      </div>
      <div className={`relative ${expanded ? 'aspect-[16/9]' : 'aspect-[16/8]'} bg-[var(--muted)]`}>
        {preview ? (
          <Image src={preview} alt={`${p.title} preview`} fill sizes={expanded ? '768px' : '416px'} className="pointer-events-none object-cover object-left-top" draggable={false} />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-sm text-[var(--muted-foreground)]">
            {p.comingSoon ? (
              <span className="animate-pulse">generating description_</span>
            ) : (
              <span className="text-center leading-relaxed">
                <span className="block text-4xl text-[var(--color-accent)]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  {p.title.split(' ').map((w) => w[0]).join('').toLowerCase()}
                </span>
                screenshot needed
              </span>
            )}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: expanded ? '2.75rem' : '1.9rem' }}>
          {p.title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed text-[var(--muted-foreground)] ${expanded ? '' : 'line-clamp-2'}`}>
          {expanded ? p.details : p.description}
        </p>
        {expanded && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-[var(--color-accent-muted)] px-3 py-1 font-mono text-xs text-[var(--color-accent)]">
                {t}
              </span>
            ))}
            <a
              href={`#project-${p.number}`}
              onClick={onClose}
              className="ml-auto font-mono text-xs text-[var(--color-accent)] hover:underline"
            >
              full write-up ↓
            </a>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className=" text-[var(--muted-foreground)] hover:text-[var(--color-accent)]">
                <FaGithub className="h-5 w-5" />
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--color-accent)]">
                <FaExternalLinkAlt className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
