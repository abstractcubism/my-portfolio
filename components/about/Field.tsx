'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FIELD, FIELD_ITEMS } from '@/lib/about';
import s from './about.module.css';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mod = (n: number, m: number) => ((n % m) + m) % m;

/** px per second the field wanders when nobody is touching it */
const DRIFT = { x: -20, y: -7 };
/** how far past the left and top an item goes before it wraps: the widest photo, and the tallest plus its caption */
const EDGE = { x: 31, y: 30 };
/** the most field units the window may show top to bottom, so nothing wraps while it is in view */
const VIEW_H = FIELD.h - EDGE.y;

/** An endless field of photos and covers. It drifts on its own; drag it any way, or pick a cover. */
export default function Field({ font, onPick }: { font: string; onPick: (go: string) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const still = useRef(false);
  const glide = useRef<(k: number) => void>(() => {});
  const dragged = useRef(false);

  useEffect(() => {
    still.current = paused || reduced();
  }, [paused]);

  useEffect(() => {
    const el = root.current!;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-item]'));
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let unit = 0;
    let holding = false;
    let hovering = false;
    let visible = true;
    let tween: gsap.core.Tween | null = null;
    let last = { x: 0, y: 0, t: 0, moved: 0 };

    // each item wraps on its own once it is fully out of view, so the field never ends
    const place = () => {
      items.forEach((it, k) => {
        const f = FIELD_ITEMS[k];
        const x = mod(f.x + EDGE.x + pos.x / unit, FIELD.w) - EDGE.x;
        const y = mod(f.y + EDGE.y + pos.y / unit, FIELD.h) - EDGE.y;
        it.style.transform = `translate3d(${x * unit}px, ${y * unit}px, 0)`;
      });
    };
    const size = () => {
      const next = Math.max(el.clientWidth / 100, el.clientHeight / VIEW_H);
      if (unit) {
        pos.x *= next / unit;
        pos.y *= next / unit;
      }
      unit = next;
      el.style.setProperty('--f', `${unit}px`);
      place();
    };
    const tick = (_: number, ms: number) => {
      if (!visible || holding || tween?.isActive()) return;
      const dt = Math.min(ms, 50) / 1000;
      const calm = still.current || hovering;
      const k = Math.exp(-dt * 3);
      const to = { x: calm ? 0 : DRIFT.x, y: calm ? 0 : DRIFT.y };
      vel.x = to.x + (vel.x - to.x) * k;
      vel.y = to.y + (vel.y - to.y) * k;
      if (Math.abs(vel.x) + Math.abs(vel.y) < 0.3) return;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
      place();
    };

    glide.current = (k) => {
      const f = FIELD_ITEMS[k];
      const box = items[k].getBoundingClientRect();
      const here = el.getBoundingClientRect();
      const dx = here.width / 2 - (box.left - here.left + (f.w * unit) / 2);
      const dy = here.height / 2 - (box.top - here.top + (f.w * unit) / 2);
      vel.x = vel.y = 0;
      tween?.kill();
      tween = gsap.to(pos, { x: pos.x + dx, y: pos.y + dy, duration: reduced() ? 0 : 0.7, ease: 'power3.out', onUpdate: place });
    };

    const down = (e: PointerEvent) => {
      if (e.button || (e.target as HTMLElement).closest('a, [data-control]')) return;
      tween?.kill();
      holding = true;
      dragged.current = false;
      vel.x = vel.y = 0;
      last = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
    };
    const move = (e: PointerEvent) => {
      if (!holding) return;
      const now = performance.now();
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const dt = Math.max(now - last.t, 1) / 1000;
      last = { x: e.clientX, y: e.clientY, t: now, moved: last.moved + Math.abs(dx) + Math.abs(dy) };
      if (last.moved > 6) {
        dragged.current = true;
        el.dataset.dragging = '';
      }
      pos.x += dx;
      pos.y += dy;
      vel.x = vel.x * 0.6 + (dx / dt) * 0.4;
      vel.y = vel.y * 0.6 + (dy / dt) * 0.4;
      place();
    };
    const up = () => {
      if (!holding) return;
      holding = false;
      delete el.dataset.dragging;
      if (performance.now() - last.t > 80 || reduced()) vel.x = vel.y = 0;
    };
    const over = (e: PointerEvent) => {
      hovering = !!(e.target as HTMLElement).closest('button[data-item]');
    };
    const leave = () => {
      hovering = false;
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerover', over);
    el.addEventListener('pointerleave', leave);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    gsap.ticker.add(tick);

    const intro = reduced()
      ? null
      : gsap.from(items.map((i) => i.firstElementChild!), { scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(1.5)', stagger: { each: 0.035 }, clearProps: 'transform,opacity' });

    return () => {
      intro?.revert();
      tween?.kill();
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointerover', over);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <section ref={root} className={s.field} aria-label="Photos and facts about Leah">
      {FIELD_ITEMS.map((f, k) => {
        const box = { width: `calc(${f.w} * var(--f))`, height: `calc(${f.h ?? f.w} * var(--f))`, left: 0, top: 0 };
        return 'src' in f ? (
          <div key={k} data-item className={s.item} style={box}>
            <figure className={s.photo}>
              <Image src={f.src} alt={f.alt} fill sizes={`${f.w}vw`} priority={k < 5} draggable={false} style={{ objectPosition: f.position }} />
              <figcaption style={{ textAlign: f.side }}>{f.caption}</figcaption>
            </figure>
          </div>
        ) : (
          <button
            key={k}
            data-item
            type="button"
            className={`${s.item} ${s.coverBtn}`}
            style={box}
            onFocus={(e) => e.target.matches(':focus-visible') && glide.current(k)}
            onClick={(e) => {
              if (dragged.current && e.detail) return;
              onPick(f.go);
            }}
          >
            <span className={`${s.cover} ${s[f.color]}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small cut-out sticker */}
              {f.sticker ? <img src={f.sticker} alt="" draggable={false} /> : <b className={font} style={{ fontSize: `calc(${(f.w * Math.min(0.4, 1.35 / f.big.length)).toFixed(2)} * var(--f))` }}>{f.big}</b>}
              <span><strong>{f.line}</strong>{f.sub}</span>
            </span>
          </button>
        );
      })}

      <div className={s.intro}>
        <h1 className={font}><span>leah hamilton</span></h1>
        <p><span>I build AI and data tools, and I&apos;m finishing up at Rutgers. The rest of me is floating around in here.</span></p>
      </div>
      <p className={s.tip}>
        <span>Drag to look around, or pick a square</span>
        <button data-control type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
      </p>
    </section>
  );
}
