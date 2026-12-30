'use client';

import { useEffect, useRef, useState } from 'react';
import s from './projects.module.css';

// two identical halves, so drifting by half its width loops without a seam
const WAVE = 'M0 40C150 0 300 0 450 40S750 80 900 40S1200 0 1350 40S1650 80 1800 40S2100 0 2250 40S2550 80 2700 40S3000 0 3150 40S3450 80 3600 40V80H0Z';
const BUBBLES = [
  { left: '14%', size: '1.1rem', delay: '0s' },
  { left: '27%', size: '0.6rem', delay: '2.4s' },
  { left: '48%', size: '0.8rem', delay: '4.1s' },
  { left: '66%', size: '1.3rem', delay: '1.3s' },
  { left: '83%', size: '0.7rem', delay: '3.2s' },
];

/** The end of the page: matcha rises behind the words and runs into the footer. */
export default function MoreBrewing({ font }: { font: string }) {
  const root = useRef<HTMLElement>(null);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const el = root.current!;
    if (el.getBoundingClientRect().top > window.innerHeight) setWaiting(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setWaiting(false), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} id="more" className={`${s.more} ${waiting ? s.wait : ''}`}>
      <div className={s.liquid} aria-hidden="true">
        <svg className={`${s.wave} ${s.back}`} viewBox="0 0 3600 80" preserveAspectRatio="none"><path d={WAVE} /></svg>
        <svg className={s.wave} viewBox="0 0 3600 80" preserveAspectRatio="none"><path d={WAVE} /></svg>
        {BUBBLES.map((b) => (
          <span key={b.left} className={s.bubble} style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay }} />
        ))}
      </div>
      <div className={s.moreIn}>
        <h2 className={font}>more brewing</h2>
        <p>The next project is still steeping.</p>
        <a className={s.cta} href="https://github.com/abstractcubism" target="_blank" rel="noopener noreferrer">
          Peek at my GitHub
        </a>
      </div>
    </section>
  );
}
