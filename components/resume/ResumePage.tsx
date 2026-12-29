'use client';

import { Bagel_Fat_One } from 'next/font/google';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FiDownload } from 'react-icons/fi';
import FooterBottom from '@/components/FooterBottom';
import { hand } from '@/components/homepage/handFont';
import { RESUME_FILENAME, RESUME_PAGE, RESUME_PDF, RESUME_SECTIONS } from '@/lib/resume';
import ResumeSheet from './ResumeSheet';
import s from './resume.module.css';

const chunky = Bagel_Fat_One({ subsets: ['latin'], weight: '400', display: 'swap' });

const WOBBLE = [[-4, 2], [3, -3], [-2, 3], [4, -2], [-3, 3], [5, -2]];
const PHOTOS = RESUME_SECTIONS.filter((x) => x.photo);

/**
 * The whole résumé on one screen. Moving the mouse over it zooms it to full reading width, and the
 * height of the mouse picks the part of the page in view, so nothing has to be scrolled or clicked.
 */
export default function ResumePage() {
  const desk = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const note = RESUME_SECTIONS.find((x) => x.id === active);

  useEffect(() => {
    const box = desk.current!;
    const sheet = paper.current!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    // zoom: 0 is the whole page, 1 is reading size. at: how far down the page, 0 to 1.
    const view = { zoom: 0, at: 0 };
    let w = 0, h = 0, edge = 0, fullW = 0, fullH = 0, rest = 1;
    let open = false;

    const draw = () => {
      const scale = rest + (1 - rest) * view.zoom;
      const restY = (h - fullH * rest) / 2;
      const readY = edge - view.at * (fullH - h + 2 * edge);
      gsap.set(sheet, { scale, x: (w - fullW * scale) / 2, y: restY + (readY - restY) * view.zoom });
    };
    const measure = () => {
      w = box.clientWidth;
      h = box.clientHeight;
      edge = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5;
      fullW = w - 2 * edge;
      fullH = (fullW * RESUME_PAGE.height) / RESUME_PAGE.width;
      rest = Math.min(1, (h - 2 * edge) / fullH);
      sheet.style.width = `${fullW}px`;
      draw();
    };
    measure();
    sheet.style.visibility = 'visible';
    const ro = new ResizeObserver(measure);
    ro.observe(box);

    const go = (zoom: number, at: number) => {
      const time = still.matches ? 0 : 0.5;
      if (zoom !== Number(open) || !time) gsap.to(view, { zoom, duration: time, ease: 'power3.out', onUpdate: draw, overwrite: 'auto' });
      gsap.to(view, { at, duration: time * 0.8, ease: 'power2.out', onUpdate: draw, overwrite: 'auto' });
      open = Boolean(zoom);
      setZoomed(open);
    };
    const leave = () => {
      go(0, view.at);
      setActive(null);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      // it opens from the small page, and stays open anywhere on the big one
      const half = ((open ? 1 : rest) * fullW) / 2;
      if (Math.abs(x - w / 2) > half) return open ? leave() : undefined;
      const at = gsap.utils.clamp(0, 1, (y - edge) / (h - 2 * edge));
      go(1, at);
      const down = ((y - edge + at * (fullH - h + 2 * edge)) / fullH) * 100;
      setActive(RESUME_SECTIONS.findLast((x) => x.top <= down + 0.5)?.id ?? null);
    };
    const out = () => open && leave();
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', out);
    return () => {
      ro.disconnect();
      gsap.killTweensOf(view);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', out);
    };
  }, []);

  return (
    <div className={s.page} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <main className={s.main}>
        <div className={s.side}>
          <h1 className={`${s.title} ${chunky.className}`} aria-label="résumé">
            {[...'résumé'].map((c, i) => (
              <span key={i} aria-hidden="true" style={{ transform: `rotate(${WOBBLE[i][0]}deg) translateY(${WOBBLE[i][1]}%)` }}>
                {c}
              </span>
            ))}
          </h1>
          <a href={RESUME_PDF} download={RESUME_FILENAME} className={s.download}>
            <FiDownload aria-hidden="true" /> Download PDF
          </a>
          <div className={s.note}>
            {note ? (
              <div key={note.id} className={s.words}>
                <b>{note.name}</b>
                <span>{note.role}</span>
                <p>{note.line}</p>
              </div>
            ) : (
              <p className={s.hint}>Hover over the page to read it up close.</p>
            )}
            <div className={`${s.prints} ${note ? s.busy : ''}`} aria-hidden="true">
              {PHOTOS.map(({ id, photo }) => (
                <figure key={id} className={`${s.print} ${id === active ? s.front : ''}`}>
                  <span className={s.shot}>
                    <Image src={photo!.src} alt="" fill sizes="22rem" style={{ objectFit: 'cover', objectPosition: photo!.focus }} />
                  </span>
                  <figcaption>{photo!.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
        <div ref={desk} className={s.desk}>
          <a ref={paper} href={RESUME_PDF} target="_blank" rel="noopener noreferrer" aria-label="Open the résumé PDF in a new tab" className={s.paper} data-zoomed={zoomed || undefined}>
            <ResumeSheet active={active} sizes="65vw" />
          </a>
        </div>
      </main>
      <div className={s.foot}>
        <FooterBottom />
      </div>
    </div>
  );
}
