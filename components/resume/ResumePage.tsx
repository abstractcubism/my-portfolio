'use client';

import { Bagel_Fat_One } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FiDownload } from 'react-icons/fi';
import { hand } from '@/components/homepage/handFont';
import { RESUME_FILENAME, RESUME_PAGE, RESUME_PDF, RESUME_SECTIONS } from '@/lib/resume';
import ResumeSheet from './ResumeSheet';
import s from './resume.module.css';

const chunky = Bagel_Fat_One({ subsets: ['latin'], weight: '400', display: 'swap' });

const WOBBLE = [[-4, 2], [3, -3], [-2, 3], [4, -2], [-3, 3], [5, -2]];
/** How long the whole page stays put on arrival before the mouse can zoom it, and how far the mouse must then move. */
const HOLD_MS = 2000;
const WAKE_PX = 24;
/** Wheel travel after which the "keep scrolling" sticker has done its job. */
const SCROLLED_PX = 160;
const PHOTOS = RESUME_SECTIONS.filter((x) => x.photo);

/**
 * The whole résumé on one screen. Moving the mouse over it zooms it to reading width around the mouse.
 * The page then holds still while the mouse moves; the wheel scrolls it, and so does resting near an edge.
 */
export default function ResumePage() {
  const desk = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [cue, setCue] = useState<'down' | 'up'>('down');
  const [scrolled, setScrolled] = useState(false);
  const note = RESUME_SECTIONS.find((x) => x.id === active);

  useEffect(() => {
    const box = desk.current!;
    const sheet = paper.current!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    // zoom: 0 is the whole page, 1 is reading size. top: how far the reading-size page is scrolled, in px.
    const view = { zoom: 0, top: 0 };
    let w = 0, h = 0, edge = 0, dock = 0, fullW = 0, fullH = 0, rest = 1;
    let open = false;
    let mouseY = 0;
    let goal = 0;
    let travel = 0;
    let aiming = false;
    // arriving with the mouse already over the page shouldn't zoom it before it has been seen whole
    let awake = false;
    let seenAt = 0;
    let from: { x: number; y: number } | null = null;
    const wake = (e: PointerEvent) => {
      if (!seenAt || performance.now() - seenAt < HOLD_MS) return false;
      from ??= { x: e.clientX, y: e.clientY };
      return Math.hypot(e.clientX - from.x, e.clientY - from.y) >= WAKE_PX;
    };

    const limit = (top: number) => gsap.utils.clamp(-edge, Math.max(-edge, fullH - h + dock), top);
    const draw = () => {
      const scale = rest + (1 - rest) * view.zoom;
      const restY = edge + (h - edge - dock - fullH * rest) / 2;
      gsap.set(sheet, { scale, x: (w - fullW * scale) / 2, y: restY + (-view.top - restY) * view.zoom });
      if (open) setCue(limit(Infinity) - goal > h * 0.08 ? 'down' : 'up');
      if (!open || aiming) return;
      const down = ((mouseY + goal) / fullH) * 100;
      setActive(RESUME_SECTIONS.findLast((x) => x.top <= down + 0.5)?.id ?? null);
    };
    const measure = () => {
      w = box.clientWidth;
      h = box.clientHeight;
      edge = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5;
      dock = edge * 3.9; // the nav stickers' room at the bottom
      fullW = w - 2 * edge;
      fullH = (fullW * RESUME_PAGE.height) / RESUME_PAGE.width;
      rest = Math.min(1, (h - edge - dock) / fullH);
      sheet.style.width = `${fullW}px`;
      goal = view.top = limit(view.top);
      draw();
    };
    measure();
    sheet.style.visibility = 'visible';
    const ro = new ResizeObserver(measure);
    ro.observe(box);

    const zoomTo = (zoom: number) => {
      open = Boolean(zoom);
      setZoomed(open);
      gsap.to(view, { zoom, duration: still.matches ? 0 : 0.5, ease: 'power3.out', onUpdate: draw, overwrite: 'auto' });
    };
    const scrollTo = (top: number) => {
      goal = limit(top);
      gsap.to(view, { top: goal, duration: still.matches ? 0 : 0.3, ease: 'power2.out', onUpdate: draw, overwrite: 'auto' });
    };
    const leave = () => {
      // the last note stays up, so its link can be reached
      zoomTo(0);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!awake && !(awake = wake(e))) return;
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left;
      mouseY = e.clientY - r.top;
      // it opens from the small page, and stays open anywhere on the big one
      const half = ((open ? 1 : rest) * fullW) / 2;
      if (Math.abs(x - w / 2) > half) return open ? leave() : undefined;
      // heading left for the note's link shouldn't change the note on the way
      aiming = open && e.movementX < 0 && -e.movementX > Math.abs(e.movementY) * 0.5;
      if (open) return draw();
      // grow around the mouse, so the line being pointed at stays under it
      const scale = rest + (1 - rest) * view.zoom;
      const line = (mouseY - Number(gsap.getProperty(sheet, 'y'))) / scale;
      gsap.killTweensOf(view);
      goal = limit(line - mouseY);
      // when it is still closing from last time, slide there rather than jump
      if (view.zoom < 0.05) view.top = goal;
      else scrollTo(goal);
      zoomTo(1);
      draw();
    };
    // the wheel scrolls the résumé first
    const wheel = (e: WheelEvent) => {
      if (!open || e.ctrlKey) return;
      const next = limit(goal + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? h : 1));
      if (Math.abs(next - goal) < 0.5) return;
      e.preventDefault();
      travel += Math.abs(next - goal);
      if (travel > SCROLLED_PX) setScrolled(true);
      scrollTo(next);
    };
    // resting near the top or bottom edge drifts that way, so the wheel is never required
    const drift = (_time: number, ms: number) => {
      // the hold starts once the loading intro is out of the way
      if (!seenAt && !document.querySelector('.intro-overlay')) seenAt = performance.now();
      if (!open || view.zoom < 0.98 || still.matches) return;
      const zone = h * 0.12;
      const low = h - dock - zone / 2;
      const push = mouseY > low ? Math.min(1, (mouseY - low) / zone) : mouseY < zone ? (mouseY - zone) / zone : 0;
      const next = limit(goal + push * Math.min(ms, 50) * 0.45);
      if (!push || next === goal) return;
      gsap.killTweensOf(view, 'top');
      goal = next;
      view.top += (goal - view.top) * 0.35;
      draw();
    };
    const out = () => open && leave();
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', out);
    box.addEventListener('wheel', wheel, { passive: false });
    gsap.ticker.add(drift);
    return () => {
      ro.disconnect();
      gsap.killTweensOf(view);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', out);
      box.removeEventListener('wheel', wheel);
      gsap.ticker.remove(drift);
    };
  }, []);

  return (
    <div id="resume-page" className={s.page} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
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
                <p>{note.line}</p>
                {note.href && (
                  <Link href={note.href} className={s.see}>
                    {note.link} →
                  </Link>
                )}
              </div>
            ) : (
              <p className={s.hint}>Hover over the page to read it up close, and scroll to move down it.</p>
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
          <div ref={paper} className={s.paper} data-zoomed={zoomed || undefined}>
            <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" aria-label="Open the résumé PDF in a new tab" className={s.cover} />
            <ResumeSheet active={zoomed ? active : null} sizes="65vw" />
          </div>
          <div aria-hidden="true" className={`${s.cue} ${hand.className}`} data-dir={cue} data-on={(zoomed && !scrolled) || undefined}>
            <span className={s.wheel} />
            {cue === 'down' ? 'keep scrolling, there’s more' : 'scroll up for the rest'}
          </div>
        </div>
      </main>
    </div>
  );
}
