'use client';

import { Bagel_Fat_One } from 'next/font/google';
import { useCallback, useState } from 'react';
import FooterBottom from '@/components/FooterBottom';
import Board from './Board';
import Field from './Field';
import Laptop from './Laptop';
import s from './about.module.css';

const chunky = Bagel_Fat_One({ subsets: ['latin'], weight: '400', display: 'swap' });

/** About: a drifting field of photos and facts, the laptop, a board of cards, then a way to say hi. */
export default function AboutClient() {
  const [picked, setPicked] = useState({ id: '', n: 0 });

  /** a square leads either to a section ("#board") or to one of the laptop's stickers */
  const onPick = useCallback((go: string) => {
    const hash = go.startsWith('#');
    if (!hash) setPicked((p) => ({ id: go, n: p.n + 1 }));
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(hash ? go.slice(1) : 'laptop')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }, []);

  return (
    <div id="about-page" className={s.page}>
      <main>
        <Field font={chunky.className} onPick={onPick} />
        <Laptop font={chunky.className} picked={picked} />
        <Board font={chunky.className} />
        <section id="say-hi" className={s.hi}>
          <h2 className={chunky.className}>come say hi</h2>
          <div>
            <a href="mailto:leahhamiltonjobs@gmail.com">Email me</a>
            <a href="https://www.linkedin.com/in/leahhami" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </section>
      </main>
      <footer className={s.foot}>
        <p className={chunky.className} aria-hidden="true">leah hamilton</p>
        <FooterBottom />
      </footer>
    </div>
  );
}
