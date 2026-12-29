'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { hand } from '@/components/homepage/handFont';
import s from './phone.module.css';

/**
 * Phone bottom navigation for the inner pages: the same stickers that hang
 * off the lanyard, sitting at the bottom of the screen. The landing itself
 * has no bar; the badge is the navigation there.
 */
const NAV = [
  { href: '/about', label: 'about', src: '/logos/cs.png' },
  { href: '/projects', label: 'projects', src: '/stickers/matchasticker.png' },
  { href: '/resume', label: 'résumé', src: '/logos/macys.png' },
];

export default function PhoneBar() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return (
    <nav className={s.dock} aria-label="pages" style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <Link href="/" className={s.dockHome} aria-label="back to the badge">
        <span className={s.dockHomeDot}>
          <Image src="/headshot.jpg" alt="" fill sizes="2.6rem" style={{ objectFit: 'cover', objectPosition: '50% 25%' }} />
        </span>
        <span className={`${s.dockLabel} ${s.hand}`}>home</span>
      </Link>
      {NAV.map(n => {
        const on = pathname === n.href;
        return (
          <Link key={n.href} href={n.href} className={`${s.dockItem} ${on ? s.dockOn : ''}`} aria-current={on ? 'page' : undefined}>
            <span className={s.dockSticker}>
              <Image src={n.src} alt="" fill sizes="3.4rem" style={{ objectFit: 'contain' }} />
            </span>
            <span className={`${s.dockLabel} ${s.hand}`}>{n.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
