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

import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { hand } from '@/components/homepage/handFont';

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
            {PAGES.map(({ label, href, bg, ink, tilt }) => {
              const active = activeHref === href;
              const restTilt = active ? -3 : tilt;
              return (
                <motion.div
                  key={href}
                  className="rounded-full"
                  initial={false}
                  animate={{
                    rotate: restTilt,
                    scale: active ? 1.12 : 1,
                    y: active ? '-0.2rem' : '0rem',
                    boxShadow: STICKER_SHADOW,
                  }}
                  whileHover={hover(restTilt)}
                  whileTap={reduceMotion ? undefined : { scale: active ? 1.06 : 0.95 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                >
                  <Link
                    href={href}
                    prefetch
                    aria-current={active ? 'page' : undefined}
                    className={`${hand.className} flex h-[2.7rem] items-center rounded-full px-[1.1rem] text-[1.45rem] font-bold leading-none outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2`}
                    style={{
                      background: active ? MATCHA : bg,
                      color: active ? '#fbfff2' : ink,
                      border: STICKER_EDGE,
                    }}
                  >
                    {label}
                  </Link>
                </motion.div>
              );
            })}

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
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
