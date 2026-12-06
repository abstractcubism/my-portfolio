'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { IconType } from 'react-icons';
import { FiHome, FiGrid, FiUser, FiFileText, FiMail } from 'react-icons/fi';

type Tab = { label: string; href: string; Icon: IconType };

const TABS: Tab[] = [
  { label: 'home', href: '/', Icon: FiHome },
  { label: 'projects', href: '/projects', Icon: FiGrid },
  { label: 'about', href: '/about', Icon: FiUser },
  { label: 'resume', href: '/resume', Icon: FiFileText },
  { label: 'contact', href: '/#contact', Icon: FiMail },
];

// Phone-only floating tab bar. Replaces the hamburger menu below the sm breakpoint.
export default function MobileTabBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Primary"
      className="sm:hidden fixed inset-x-0 bottom-0 z-50 px-4 pointer-events-none"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <motion.ul
        initial={reduceMotion ? false : { y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.2 }}
        className="pointer-events-auto mx-auto flex max-w-sm items-center justify-between rounded-full border px-2 py-1.5"
        style={{
          background: 'color-mix(in oklch, var(--background) 72%, transparent)',
          backdropFilter: 'blur(20px) saturate(160%)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
          borderColor: 'color-mix(in oklch, var(--border) 70%, transparent)',
          boxShadow: '0 10px 32px oklch(0.1 0 0 / 0.12)',
        }}
      >
        {TABS.map(({ label, href, Icon }) => {
          const isActive = href === '/#contact' ? false : pathname === href;
          return (
            <li key={label} className="relative flex-1">
              <Link
                href={href}
                prefetch
                aria-current={isActive ? 'page' : undefined}
                className="relative z-10 flex flex-col items-center gap-0.5 py-1.5 font-mono text-[0.5625rem] tracking-[0.12em] transition-colors duration-200"
                style={{ color: isActive ? 'var(--color-accent)' : 'var(--muted-foreground)' }}
              >
                <motion.span
                  whileTap={reduceMotion ? undefined : { scale: 0.82 }}
                  className="inline-flex"
                >
                  <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                </motion.span>
                {label}
              </Link>
              {isActive && (
                <motion.span
                  layoutId="tab-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[var(--color-accent-subtle)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          );
        })}
      </motion.ul>
    </nav>
  );
}
