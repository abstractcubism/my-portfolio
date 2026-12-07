'use client';

/*
 * Liquid-glass dock: the desktop navbar once the visitor starts scrolling.
 * The top bar hides and this pill drops from where the nav was, bounces on
 * the bottom edge of the screen and settles there.
 *
 * Inspired by the LiquidNavbar component by Guglielmo Giannattasio
 * (https://guglielmogiannattasio.it). Rebuilt from scratch for this site:
 * matcha/cream glass, café icons, site routes.
 */

import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition, type Variants } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

type DockItem = {
  label: string;
  href: string;
  icon: (props: { active: boolean }) => ReactNode;
};

const draw = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/* ---------- icons, each with its own little hover move ---------- */

const steam: Variants = {
  rest: { y: 0, opacity: 1 },
  hover: { y: [0, -2.5, 0], opacity: [1, 0.35, 1], transition: { duration: 0.9, ease: 'easeInOut' } },
};
function CupIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.2rem] w-[1.2rem]" aria-hidden>
      <motion.g variants={steam} {...draw}>
        <path d="M9 2.8c-1 1 1 2 0 3.4" />
        <path d="M12.5 2.8c-1 1 1 2 0 3.4" />
      </motion.g>
      <g {...draw}>
        <path d="M4.5 9.5h11.5v4a5.5 5.5 0 0 1-5.5 5.5h-.5a5.5 5.5 0 0 1-5.5-5.5z" />
        <path d="M16 10.5h1.4a2.6 2.6 0 0 1 0 5.2H16" />
        <path d="M3.5 21.2h14" />
      </g>
    </svg>
  );
}

const swing: Variants = {
  rest: { rotate: 0 },
  hover: { rotate: [0, -12, 9, -5, 2, 0], transition: { duration: 0.8, ease: 'easeInOut' } },
};
function MenuBoardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.2rem] w-[1.2rem] overflow-visible" aria-hidden>
      <motion.g variants={swing} style={{ originX: '50%', originY: '0%' }} {...draw}>
        <path d="M12 1.8v2.2" />
        <rect x="4" y="4" width="16" height="11" rx="1.6" />
        <path d="M7.5 7.8h9M7.5 11h5.5" />
      </motion.g>
      <g {...draw}>
        <path d="M7 15l-1.8 6M17 15l1.8 6" />
      </g>
    </svg>
  );
}

const flutter: Variants = {
  rest: { rotate: 0, y: 0 },
  hover: {
    rotate: [0, 18, -14, 8, 0],
    y: [0, -1.5, 0.5, -0.5, 0],
    transition: { duration: 0.85, ease: 'easeInOut' },
  },
};
function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.2rem] w-[1.2rem] overflow-visible" aria-hidden>
      <motion.g variants={flutter} style={{ originX: '20%', originY: '85%' }} {...draw}>
        <path d="M4.5 19.5C4.5 11 9.5 5.5 19.5 4.5c-.8 9.8-6.2 15-15 15z" />
        <path d="M4.5 19.5l9-9M9.5 14.5h3.4M12 12V8.8" />
      </motion.g>
    </svg>
  );
}

const print: Variants = {
  rest: { y: 0 },
  hover: { y: [0, 3.5, -1.2, 0], transition: { duration: 0.7, ease: 'easeOut' } },
};
function ReceiptIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.2rem] w-[1.2rem] overflow-visible" aria-hidden>
      <motion.g variants={print} {...draw}>
        <path d="M6 2.8h12v18.4l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" />
        <path d="M9 7.5h6M9 10.8h6M9 14.1h3.6" />
      </motion.g>
    </svg>
  );
}

const ITEMS: DockItem[] = [
  { label: 'home', href: '/', icon: CupIcon },
  { label: 'projects', href: '/projects', icon: MenuBoardIcon },
  { label: 'about', href: '/about', icon: LeafIcon },
  { label: 'resume', href: '/resume', icon: ReceiptIcon },
];

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leahhami', Icon: FaLinkedin },
  { label: 'GitHub', href: 'https://github.com/abstractcubism', Icon: FaGithub },
];

/* ---------- glass recipe ---------- */

const GLASS_STYLE = {
  background:
    'linear-gradient(180deg, oklch(0.995 0.02 110 / 0.5) 0%, oklch(0.93 0.05 135 / 0.32) 100%)',
  border: '1px solid oklch(1 0 0 / 0.6)',
  boxShadow: [
    'inset 0 0.0625rem 0 oklch(1 0 0 / 0.9)',
    'inset 0 -0.75rem 1.25rem -0.75rem oklch(0.44 0.13 140 / 0.28)',
    'inset 0 0 0 0.0625rem oklch(0.44 0.13 140 / 0.08)',
    '0 1rem 2.25rem -0.9rem oklch(0.28 0.08 140 / 0.45)',
    '0 0.2rem 0.5rem oklch(0.28 0.05 140 / 0.14)',
  ].join(', '),
} as const;

const BLUR = 'blur(0.85rem) saturate(185%) brightness(1.04)';

/** Chromium can refract the backdrop through an SVG filter; other browsers get plain frosted glass. */
function useCanRefract() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const isChromium = typeof (window as unknown as { chrome?: unknown }).chrome !== 'undefined';
    setOk(isChromium && CSS.supports('backdrop-filter', 'url(#a) blur(1px)'));
  }, []);
  return ok;
}

export default function LiquidDock({ visible }: { visible: boolean }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const canRefract = useCanRefract();
  const shellRef = useRef<HTMLDivElement>(null);

  // How far the pill has to fall: from where the top bar was to its resting spot.
  // Only read while visible, which is never during server render.
  let fallFrom = 0;
  if (visible && typeof window !== 'undefined') {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    fallFrom = -(window.innerHeight - rem * 6.5);
  }

  const activeHref =
    ITEMS.find((item) => (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)))?.href ?? null;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = shellRef.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((event.clientX - box.left) / box.width) * 100}%`);
    el.style.setProperty('--my', `${((event.clientY - box.top) / box.height) * 100}%`);
  };

  // Fall, hit the floor, two shrinking bounces, settle. Squash on each landing.
  const t = [0, 0.42, 0.5, 0.64, 0.76, 0.86, 1];
  const enter: TargetAndTransition = reduceMotion
    ? { opacity: 1, y: 0 }
    : {
        opacity: [0, 1, 1, 1, 1, 1, 1],
        y: [fallFrom, 0, 0, fallFrom * 0.07, 0, fallFrom * 0.015, 0],
        scaleY: [1.06, 1, 0.82, 1.04, 0.93, 1.01, 1],
        scaleX: [0.94, 1, 1.12, 0.98, 1.05, 1, 1],
        transition: {
          duration: 1,
          times: t,
          ease: ['easeIn', 'linear', 'easeOut', 'easeIn', 'easeOut', 'easeInOut'],
        },
      };

  return (
    <>
      {/* turbulence-based refraction for the glass edge (Chromium only) */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="dock-liquid" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.5" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <AnimatePresence>
        {visible && (
          <motion.div
            key="liquid-dock"
            className="pointer-events-none fixed inset-x-0 bottom-[1.5rem] z-50 flex justify-center"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: fallFrom }}
            animate={enter}
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.15 } }
                : { opacity: 0, y: '160%', transition: { duration: 0.28, ease: 'easeIn' } }
            }
            style={{ transformOrigin: '50% 100%' }}
          >
            <nav aria-label="Site" className="pointer-events-auto">
              <div
                ref={shellRef}
                onPointerMove={onPointerMove}
                className="group/dock relative flex items-center gap-[0.25rem] rounded-full p-[0.35rem]"
                style={{
                  ...GLASS_STYLE,
                  backdropFilter: canRefract ? `url(#dock-liquid) ${BLUR}` : BLUR,
                  WebkitBackdropFilter: BLUR,
                }}
              >
                {/* specular glint that follows the cursor */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover/dock:opacity-100"
                  style={{
                    background:
                      'radial-gradient(9rem 3.5rem at var(--mx, 50%) var(--my, 0%), oklch(1 0 0 / 0.55), transparent 70%)',
                    mixBlendMode: 'soft-light',
                  }}
                />
                {/* top rim highlight */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-[1.25rem] top-[0.15rem] h-[0.4rem] rounded-full"
                  style={{ background: 'linear-gradient(180deg, oklch(1 0 0 / 0.75), transparent)' }}
                />

                {ITEMS.map(({ label, href, icon: Icon }) => {
                  const active = activeHref === href;
                  return (
                    <motion.div key={href} initial="rest" animate="rest" whileHover="hover" className="relative">
                      <Link
                        href={href}
                        prefetch
                        aria-label={label}
                        aria-current={active ? 'page' : undefined}
                        className="group/item relative flex h-[2.6rem] items-center gap-[0.45rem] rounded-full px-[0.85rem] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                        style={{ color: active ? 'oklch(0.97 0.025 100)' : 'oklch(0.32 0.07 140)' }}
                      >
                        {active && (
                          <motion.span
                            layoutId="dock-blob"
                            aria-hidden
                            className="absolute inset-0 rounded-full"
                            transition={{ type: 'spring', stiffness: 520, damping: 30, mass: 0.8 }}
                            style={{
                              background:
                                'linear-gradient(180deg, oklch(0.6 0.13 138) 0%, oklch(0.45 0.13 140) 100%)',
                              boxShadow:
                                'inset 0 0.0625rem 0 oklch(1 0 0 / 0.45), inset 0 -0.3rem 0.6rem oklch(0.3 0.1 140 / 0.35), 0 0.3rem 0.8rem -0.2rem oklch(0.35 0.12 140 / 0.55)',
                            }}
                          />
                        )}
                        {!active && (
                          <span
                            aria-hidden
                            className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover/item:opacity-100"
                            style={{ background: 'oklch(0.44 0.13 140 / 0.1)' }}
                          />
                        )}
                        <span className="relative flex items-center">
                          <Icon active={active} />
                        </span>
                        <AnimatePresence initial={false}>
                          {active && (
                            <motion.span
                              key="label"
                              className="relative overflow-hidden whitespace-nowrap font-mono text-[0.72rem] tracking-[0.16em]"
                              initial={{ width: 0, opacity: 0 }}
                              animate={{ width: 'auto', opacity: 1 }}
                              exit={{ width: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeOut' }}
                            >
                              {label}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </Link>
                      {!active && (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute bottom-full left-1/2 mb-[0.55rem] -translate-x-1/2 translate-y-[0.25rem] whitespace-nowrap rounded-full px-[0.6rem] py-[0.2rem] font-mono text-[0.65rem] tracking-[0.16em] opacity-0 transition-all duration-200 [div:hover>&]:translate-y-0 [div:hover>&]:opacity-100"
                          style={{
                            background: 'oklch(0.97 0.018 85 / 0.92)',
                            color: 'oklch(0.32 0.07 140)',
                            boxShadow: '0 0.3rem 0.8rem -0.3rem oklch(0.28 0.08 140 / 0.4)',
                          }}
                        >
                          {label}
                        </span>
                      )}
                    </motion.div>
                  );
                })}

                <span aria-hidden className="mx-[0.3rem] h-[1.4rem] w-px" style={{ background: 'oklch(0.44 0.13 140 / 0.25)' }} />

                {SOCIALS.map(({ label, href, Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="relative flex h-[2.6rem] w-[2.6rem] items-center justify-center rounded-full transition-colors duration-200 hover:bg-[oklch(0.44_0.13_140_/_0.1)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] outline-none"
                    style={{ color: 'oklch(0.32 0.07 140)' }}
                    whileHover={reduceMotion ? undefined : { rotate: [0, -12, 10, -6, 0], transition: { duration: 0.5 } }}
                  >
                    <Icon style={{ width: '1.05rem', height: '1.05rem' }} />
                  </motion.a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
