'use client';

/*
 * Desktop navbar once the visitor starts scrolling: the top bar hides and a
 * row of stickers drops from where the nav was, bounces on the bottom edge of
 * the screen and settles there. The current page is the big green sticker.
 *
 * The drop-to-a-bottom-dock idea comes from the LiquidNavbar component by
 * Guglielmo Giannattasio (https://guglielmogiannattasio.it); this is a
 * from-scratch scrapbook take on it.
 */

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
  type TargetAndTransition,
} from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { hand } from '@/components/homepage/handFont';
import { toggleNight, useNight } from '@/lib/night';

type Sticker = { label: string; href: string; bg: string; ink: string; tilt: number };

// paper colours from the site's scrapbook bits; the active page always turns matcha
const PAGES: Sticker[] = [
  { label: 'home', href: '/', bg: '#f4e3b5', ink: '#5a3e1c', tilt: -4 },
  { label: 'projects', href: '/projects', bg: '#f6cfc6', ink: '#7a3324', tilt: 3 },
  { label: 'about', href: '/about', bg: '#d7e8c4', ink: '#2f5c1c', tilt: -2 },
  { label: 'resume', href: '/resume', bg: '#cfe0ec', ink: '#24465c', tilt: 4 },
];

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leahhami', Icon: FaLinkedin, tilt: -6 },
  { label: 'GitHub', href: 'https://github.com/abstractcubism', Icon: FaGithub, tilt: 5 },
];

const MATCHA = '#3f7a2a';
const STICKER_EDGE = '0.2rem solid #fff';
const STICKER_SHADOW = '0 0.25rem 0.5rem rgba(50, 40, 20, 0.28), 0 0 0 0.0625rem rgba(0, 0, 0, 0.04)';
const LIFTED_SHADOW = '0 0.7rem 1rem -0.2rem rgba(50, 40, 20, 0.32), 0 0 0 0.0625rem rgba(0, 0, 0, 0.04)';

export default function NavDock({ visible }: { visible: boolean }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  // How far the row has to fall: from where the top bar was to its resting spot.
  // Only read while visible, which is never during server render.
  let fallFrom = 0;
  if (visible && typeof window !== 'undefined') {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    fallFrom = -(window.innerHeight - rem * 6.5);
  }

  const activeHref =
    PAGES.find((p) => (p.href === '/' ? pathname === '/' : pathname.startsWith(p.href)))?.href ?? null;

  // Fall, hit the floor, two shrinking bounces, settle. Squash on each landing.
  const enter: TargetAndTransition = reduceMotion
    ? { opacity: 1, y: 0 }
    : {
        opacity: [0, 1, 1, 1, 1, 1, 1],
        y: [fallFrom, 0, 0, fallFrom * 0.07, 0, fallFrom * 0.015, 0],
        scaleY: [1.06, 1, 0.84, 1.04, 0.94, 1.01, 1],
        scaleX: [0.94, 1, 1.1, 0.98, 1.04, 1, 1],
        transition: {
          duration: 1,
          times: [0, 0.42, 0.5, 0.64, 0.76, 0.86, 1],
          ease: ['easeIn', 'linear', 'easeOut', 'easeIn', 'easeOut', 'easeInOut'],
        },
      };

  const hover = (tilt: number) =>
    reduceMotion
      ? undefined
      : {
          y: '-0.3rem',
          rotate: [tilt, tilt - 4, tilt + 3, tilt],
          boxShadow: LIFTED_SHADOW,
          transition: { duration: 0.45 },
        };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nav-dock"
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
          <nav aria-label="Site" className="pointer-events-auto flex items-center gap-[0.55rem]">
            {PAGES.map((page) => (
              <PeelSticker
                key={page.href}
                {...page}
                active={activeHref === page.href}
                reduceMotion={!!reduceMotion}
              />
            ))}

            {SOCIALS.map(({ label, href, Icon, tilt }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-[2.7rem] w-[2.7rem] items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
                style={{ background: '#fffdf6', color: '#2f5c1c', border: STICKER_EDGE }}
                initial={false}
                animate={{ rotate: tilt, boxShadow: STICKER_SHADOW }}
                whileHover={hover(tilt)}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                <Icon style={{ width: '1.05rem', height: '1.05rem' }} />
              </motion.a>
            ))}

            <LampSticker hover={hover} reduceMotion={!!reduceMotion} />
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- the hero's pull-chain lamp, shrunk into a sticker ---------- */

function LampSticker({
  hover,
  reduceMotion,
}: {
  hover: (tilt: number) => TargetAndTransition | undefined;
  reduceMotion: boolean;
}) {
  const night = useNight();
  const tilt = 4;
  return (
    <motion.button
      type="button"
      onClick={toggleNight}
      aria-pressed={night}
      aria-label={night ? 'turn the café lights back on' : 'turn the café lights off'}
      title={night ? 'lights on' : 'lights off'}
      className="relative flex h-[2.7rem] w-[2.7rem] cursor-pointer items-start justify-center overflow-visible rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
      style={{
        background: night ? '#262a44' : '#fffdf6',
        border: STICKER_EDGE,
        transition: 'background 0.5s',
      }}
      initial={false}
      animate={{ rotate: tilt, boxShadow: night ? `${STICKER_SHADOW}, 0 0 1rem rgba(255, 200, 120, 0.45)` : STICKER_SHADOW }}
      whileHover={hover(tilt)}
      whileTap={reduceMotion ? undefined : { scale: 0.92, y: '0.15rem' }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
    >
      <svg viewBox="0 0 40 44" className="h-[2.3rem] w-[2.1rem] overflow-visible" aria-hidden>
        <line x1="20" y1="-2" x2="20" y2="10" stroke={night ? '#c9cbe0' : '#2b2a26'} strokeWidth="2" />
        {night && <ellipse cx="20" cy="25" rx="13" ry="8" fill="rgba(255,214,140,0.55)" style={{ filter: 'blur(3px)' }} />}
        <path d="M7 24 Q9 9 20 8 Q31 9 33 24z" fill={MATCHA} stroke="#2b2a26" strokeWidth="2" />
        <ellipse cx="20" cy="24.5" rx="6" ry="2.4" fill={night ? '#fff4cf' : '#f4e3b5'} stroke="#2b2a26" strokeWidth="1.5" />
        {/* the chain */}
        <g fill={night ? '#c9cbe0' : '#9a968c'}>
          {[28, 31, 34, 37].map((cy) => <circle key={cy} cx="28" cy={cy} r="1.1" />)}
        </g>
        <rect x="26.3" y="38.5" width="3.4" height="5" rx="1.6" fill="#e0b43a" stroke="#6b4f3a" strokeWidth="1" />
      </svg>
    </motion.button>
  );
}

/* ---------- a sticker whose bottom-right corner peels up on hover ---------- */

const PEEL = 1.3; // rem the corner lifts along the diagonal
const RADIUS = '0.7rem';

function PeelSticker({
  label,
  href,
  bg,
  ink,
  tilt,
  active,
  reduceMotion,
}: Sticker & { active: boolean; reduceMotion: boolean }) {
  const peel = useSpring(0, { stiffness: 380, damping: 24 });
  // cut the peeled corner away from the sticker...
  const mask = useTransform(peel, (p) => {
    const d = `${(p * PEEL).toFixed(3)}rem`;
    return `linear-gradient(315deg, transparent ${d}, #000 calc(${d} + 0.5px))`;
  });
  // ...and fold it back over the front as the sticker's white backing
  const flap = useTransform(peel, (p) => `${(p * PEEL * Math.SQRT2).toFixed(3)}rem`);
  const restTilt = active ? -3 : tilt;

  return (
    <motion.div
      className="relative"
      initial={false}
      animate={{ rotate: restTilt, scale: active ? 1.12 : 1, y: active ? '-0.2rem' : '0rem' }}
      whileHover={reduceMotion ? undefined : { y: active ? '-0.4rem' : '-0.2rem' }}
      whileTap={reduceMotion ? undefined : { scale: active ? 1.06 : 0.95 }}
      onHoverStart={() => peel.set(1)}
      onHoverEnd={() => peel.set(0)}
      onFocus={() => peel.set(1)}
      onBlur={() => peel.set(0)}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      style={{ filter: 'drop-shadow(0 0.25rem 0.3rem rgba(50, 40, 20, 0.28))' }}
    >
      <motion.div style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <Link
          href={href}
          prefetch
          aria-current={active ? 'page' : undefined}
          className={`${hand.className} flex h-[2.7rem] items-center px-[1.1rem] text-[1.45rem] font-bold leading-none outline-none transition-colors duration-200 focus-visible:underline`}
          style={{
            background: active ? MATCHA : bg,
            color: active ? '#fbfff2' : ink,
            border: STICKER_EDGE,
            borderRadius: RADIUS,
          }}
        >
          {label}
        </Link>
      </motion.div>
      {/* the lifted corner: sticker backing, a little shaded where it curls */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0"
        style={{
          width: flap,
          height: flap,
          borderTopLeftRadius: '0.35rem',
          background:
            'linear-gradient(315deg, transparent 50%, #d9d3c4 50%, #f4f0e6 70%, #ffffff 100%)',
          filter: 'drop-shadow(-0.08rem -0.08rem 0.12rem rgba(50, 40, 20, 0.25))',
        }}
      />
    </motion.div>
  );
}
