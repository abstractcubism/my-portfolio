'use client';

import Image from 'next/image';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { FiDownload, FiExternalLink } from 'react-icons/fi';
import { HiOutlineMail } from 'react-icons/hi';
import { hand } from '@/components/homepage/handFont';
import ResumeSheet from '@/components/resume/ResumeSheet';
import r from '@/components/resume/resume.module.css';
import { RESUME_FILENAME, RESUME_PDF, RESUME_SECTIONS } from '@/lib/resume';
import s from './phone.module.css';

const PHOTOS = RESUME_SECTIONS.flatMap((x) => x.photo ?? []).slice(0, 3);

/** Phone résumé page: the whole page on a clipboard. Tap a spot to zoom in there and drag around; tap again for the whole page. */
export default function PhoneResume() {
  const view = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const from = useRef<{ box: DOMRect; x: number; y: number } | null>(null);
  const [reading, setReading] = useState(false);

  const toggle = (e: React.MouseEvent) => {
    const box = sheet.current!.getBoundingClientRect();
    // a keyboard press has no position, so zoom to the top of the page
    const tapped = e.detail > 0;
    from.current = { box, x: tapped ? (e.clientX - box.left) / box.width : 0, y: tapped ? (e.clientY - box.top) / box.height : 0 };
    setReading(!reading);
  };

  // put the tapped spot mid-view, then grow or shrink from where the page just was
  useLayoutEffect(() => {
    const start = from.current;
    const v = view.current!;
    const el = sheet.current!;
    if (!start) return;
    v.scrollTo(reading ? start.x * el.offsetWidth - v.clientWidth / 2 : 0, reading ? start.y * el.offsetHeight - v.clientHeight / 2 : 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const end = el.getBoundingClientRect();
    el.animate(
      [{ transform: `translate(${start.box.left - end.left}px, ${start.box.top - end.top}px) scale(${start.box.width / end.width})` }, { transform: 'none' }],
      { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
  }, [reading]);

  return (
    <div className={s.page} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <div className={s.board}>
        <span className={s.boardClip} />
        <div className={s.sheetPage}>
          <div ref={view} className={`${r.view} ${reading ? r.reading : ''}`}>
            <div ref={sheet} className={r.small}>
              <button type="button" onClick={toggle} className={r.cover} aria-label={reading ? 'show the whole résumé page' : 'zoom in on the résumé'} />
              {/* too small to tap until zoomed in */}
              <ResumeSheet links={reading} sizes="240vw" />
            </div>
            {!reading && (
              <div className={r.taped} aria-hidden="true">
                {PHOTOS.map((photo) => (
                  <figure key={photo.src} className={r.print}>
                    <span className={r.shot}>
                      <Image src={photo.src} alt="" fill sizes="9rem" style={{ objectFit: 'cover', objectPosition: photo.focus }} />
                    </span>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
          <span className={`${s.zoom} ${s.hand} ${reading ? '' : r.corner}`}>{reading ? 'tap for whole page' : 'tap to zoom'}</span>
        </div>
      </div>
      <div className={s.acts}>
        <a className={s.inkBtn} href={RESUME_PDF} download={RESUME_FILENAME}>
          <FiDownload aria-hidden="true" /> download pdf
        </a>
        <a className={s.lineBtn} href={RESUME_PDF} target="_blank" rel="noopener noreferrer">
          <FiExternalLink aria-hidden="true" /> open
        </a>
        <a className={s.lineBtn} href="mailto:leahhamiltonjobs@gmail.com" aria-label="email leah">
          <HiOutlineMail />
        </a>
      </div>
    </div>
  );
}
