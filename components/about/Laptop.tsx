'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import { STICKERS } from '@/lib/about';
import s from './about.module.css';

gsap.registerPlugin(Draggable, useGSAP);

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** how long each sticker keeps the floor before the next one takes over */
const REST_S = 6.5;
/** and how long after someone picks one themselves */
const TOUCHED_S = 14;

/** Decorate my laptop: the stickers take turns talking, or drag and click them. */
export default function Laptop({ font, picked }: { font: string; picked: { id: string; n: number } }) {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [away, setAway] = useState(true);
  const rest = useRef(REST_S);
  const sticker = STICKERS[on];

  const pick = useCallback((k: number) => {
    rest.current = TOUCHED_S;
    setOn(k);
  }, []);

  // a square in the field above can ask for a sticker
  useEffect(() => {
    const k = STICKERS.findIndex((x) => x.id === picked.id);
    if (k >= 0) pick(k);
  }, [picked, pick]);

  useEffect(() => {
    if (paused || held || away || reduced()) return;
    const t = window.setTimeout(() => {
      rest.current = REST_S;
      setOn((k) => (k + 1) % STICKERS.length);
    }, rest.current * 1000);
    return () => window.clearTimeout(t);
  }, [on, paused, held, away]);

  const { contextSafe } = useGSAP(
    () => {
      const drags = gsap.utils.toArray<HTMLElement>('[data-sticker]').map((el, k) =>
        Draggable.create(el, {
          type: 'x,y',
          bounds: '[data-lid]',
          minimumMovement: 5,
          onClick: () => pick(k),
          onDragEnd: () => pick(k),
        })[0]
      );
      return () => drags.forEach((d) => d.kill());
    },
    { scope: root }
  );

  // the laptop slides in and the stickers get slapped on the first time it is seen
  useEffect(() => {
    const lid = root.current!.querySelector('[data-lid]')!;
    let seen = false;
    let first = !reduced() && lid.getBoundingClientRect().top > window.innerHeight * 0.8;
    if (first) contextSafe(() => gsap.set('[data-slap]', { opacity: 0 }))();
    const update = () => setAway(!seen || document.hidden);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
      if (seen && first) {
        first = false;
        contextSafe(() => {
          gsap.fromTo('[data-slap]', { scale: 1.9, opacity: 0, rotation: (i: number) => (i % 2 ? 24 : -24) }, { scale: 1, opacity: 1, rotation: 0, duration: 0.32, ease: 'power3.in', stagger: 0.13, delay: 0.15 });
        })();
      }
    }, { threshold: 0.35 });
    io.observe(lid);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  return (
    <section ref={root} id="laptop" className={s.laptop}>
      <h2 className={font}>decorate my laptop!</h2>
      <div className={s.row} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}>
        <div className={s.side}>
          <div key={sticker.id} className={s.now}>
            <h3 className={font}>{sticker.title}</h3>
            <p>{sticker.text}</p>
            {sticker.credit && (
              <small>
                Sticker art by <a href={sticker.credit.url} target="_blank" rel="noopener noreferrer">{sticker.credit.label}</a>
              </small>
            )}
            {sticker.prints && (
              <div className={`${s.prints} ${sticker.prints.length > 4 ? s.many : ''}`}>
                {sticker.prints.map((x) => (
                  <figure key={x.src} className={x.tall ? s.tall : ''}>
                    <span><Image src={x.src} alt={x.caption} fill sizes="16rem" style={{ objectPosition: x.position }} /></span>
                    <figcaption>{x.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
          <div className={s.tabs} role="group" aria-label="Pick a sticker">
            {STICKERS.map((x, k) => (
              <button key={x.id} type="button" aria-pressed={k === on} onClick={() => pick(k)}>{x.label}</button>
            ))}
          </div>
        </div>

        <div>
          <div data-lid className={s.lid}>
            <Image src="/laptop-lid.webp" alt="Leah's laptop lid" fill sizes="(min-width: 64rem) 55vw, 90vw" draggable={false} />
            {STICKERS.map((x, k) => (
              <div key={x.id} data-sticker className={`${s.sticker} ${k === on ? s.up : ''}`} style={{ left: `${x.x}%`, top: `${x.y}%`, width: `${x.w}%` }}>
                <div data-slap>
                  {/* eslint-disable-next-line @next/next/no-img-element -- sized by the lid, natural ratio */}
                  <img src={x.src} alt={x.alt} draggable={false} className={x.photo ? s.mugshot : ''} style={{ rotate: `${x.tilt}deg` }} />
                </div>
              </div>
            ))}
          </div>
          <p className={s.hint}>
            Drag the stickers, or click one
            <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
          </p>
        </div>
      </div>
    </section>
  );
}
