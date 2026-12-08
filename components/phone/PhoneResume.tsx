'use client';

import Image from 'next/image';
import React from 'react';
import { FiDownload, FiExternalLink } from 'react-icons/fi';
import { HiOutlineMail } from 'react-icons/hi';
import { hand } from '@/components/homepage/handFont';
import s from './phone.module.css';

const RESUME_PATH = '/resume.pdf';

/**
 * Phone résumé page: page one of the PDF on a clipboard. Tapping the page
 * opens the real PDF (where pinch-zoom works natively).
 * public/resume-preview.png is page one of resume.pdf; re-export it when the résumé changes.
 */
export default function PhoneResume() {
  return (
    <div className={s.page} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <div className={s.board}>
        <span className={s.boardClip} />
        <a className={s.sheetPage} href={RESUME_PATH} target="_blank" rel="noopener noreferrer" aria-label="open the résumé PDF">
          <Image src="/resume-preview.png" alt="Leah Hamilton's résumé, page one" fill sizes="22rem" style={{ objectFit: 'cover', objectPosition: 'top' }} priority />
          <span className={`${s.zoom} ${s.hand}`}>tap to zoom</span>
        </a>
      </div>
      <div className={s.acts}>
        <a className={s.inkBtn} href={RESUME_PATH} download="Leah-Hamilton-Resume.pdf">
          <FiDownload aria-hidden="true" /> download
        </a>
        <a className={s.lineBtn} href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
          <FiExternalLink aria-hidden="true" /> open pdf
        </a>
        <a className={s.lineBtn} href="mailto:leahhamiltonjobs@gmail.com" aria-label="email leah">
          <HiOutlineMail />
        </a>
      </div>
    </div>
  );
}
