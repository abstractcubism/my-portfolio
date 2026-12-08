'use client';

import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { hand } from '@/components/homepage/handFont';
import { PROJECTS } from '@/lib/projects';
import s from './phone.module.css';

/** one-line outcome on each card (matches the desktop menu board) */
const RESULT: Record<string, string> = {
  reroot: 'top 5 @ techstart 2026',
  'Portfolio Website': "you're looking at it",
};
const SHOT: Record<string, string> = {
  reroot: '/projects/reroot.jpg',
  'Portfolio Website': '/projects/portfolio.jpg',
};

const ITEMS = [...PROJECTS].sort(
  (a, b) => Number(!!a.comingSoon) - Number(!!b.comingSoon) || Number(b.title === 'reroot') - Number(a.title === 'reroot'),
);

/** Phone projects page: one menu card per project, swiped sideways. */
export default function PhoneProjects() {
  const snapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = snapRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 14)));
  };
  const go = (i: number) => {
    const el = snapRef.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <div className={s.page} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <div className={s.projHd}>
        <h1 className={s.h1}>the menu</h1>
        <span className={s.kick}>{ITEMS.length} items · swipe →</span>
      </div>

      <div ref={snapRef} className={s.snap} onScroll={onScroll}>
        {ITEMS.map((p, i) => {
          const view = p.live ?? p.github;
          const shot = SHOT[p.title];
          return (
            <article key={p.title} className={s.card} aria-label={p.title}>
              <span className={`${s.no} ${s.hand}`}>{String(i + 1).padStart(2, '0')}</span>
              <div className={s.pol}>
                <span className={s.clip} />
                <div className={s.polImg}>
                  {shot ? (
                    <Image src={shot} alt={`${p.title} screenshot`} fill sizes="18rem" style={{ objectFit: 'cover', objectPosition: 'left top' }} />
                  ) : (
                    <span className={`${s.soonArt} ${s.hand}`}>brewing…</span>
                  )}
                </div>
              </div>
              <h2 className={`${s.cardTitle} ${s.hand}`}>{p.comingSoon ? "something's brewing" : p.title.toLowerCase()}</h2>
              {RESULT[p.title] && <div className={s.res}>{RESULT[p.title]}</div>}
              <p className={s.desc}>{p.description}</p>
              {p.tags.length > 0 && (
                <div className={s.tags}>
                  {p.tags.map(t => (
                    <span key={t} className={s.chip}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {(view || p.github) && (
                <div className={s.row}>
                  {view && (
                    <a className={s.inkBtn} href={view} target="_blank" rel="noopener noreferrer">
                      view <FiExternalLink aria-hidden="true" />
                    </a>
                  )}
                  {p.github && (
                    <a className={s.lineBtn} href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
                      <FaGithub />
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className={s.beans}>
        {ITEMS.map((p, i) => (
          <button key={p.title} type="button" className={`${s.bean} ${i === active ? s.beanOn : ''}`} onClick={() => go(i)} aria-label={`show ${p.title}`} />
        ))}
      </div>
    </div>
  );
}
