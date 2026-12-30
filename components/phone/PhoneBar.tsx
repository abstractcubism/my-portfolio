'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { hand } from '@/components/homepage/handFont';
import s from './phone.module.css';

const TITLES: Record<string, string> = { '/projects': 'projects', '/about': 'Leah Hamilton', '/resume': 'résumé' };

/**
 * Phone top bar for the inner pages: a tiny swinging badge that takes you
 * back to the landing, the page name, and the two social pins. The landing
 * itself has no bar (the lanyard is the navigation).
 */
export default function PhoneBar() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return (
    <header className={s.bar} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <Link href="/" className={s.mini} aria-label="back to the badge">
        <span className={s.miniStrap} />
        <span className={s.miniCard}>
          <span className={s.miniBand} />
          <span className={s.miniPhoto}>
            <Image src="/headshot.jpg" alt="" fill sizes="2rem" style={{ objectFit: 'cover', objectPosition: '50% 25%' }} />
          </span>
        </span>
      </Link>
      <span className={`${s.barTitle} ${s.hand}`}>{TITLES[pathname] ?? ''}</span>
      <span className={s.pins}>
        <a className={s.pin} style={{ background: '#2c5f9e' }} href="https://www.linkedin.com/in/leahhami" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        <a className={s.pin} style={{ background: '#2b2a26' }} href="https://github.com/abstractcubism" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
      </span>
    </header>
  );
}
