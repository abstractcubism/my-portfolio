'use client';

import { Bagel_Fat_One } from 'next/font/google';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import FooterBottom from '@/components/FooterBottom';
import { POURED } from '@/components/MatchaPour';
import { PRINTS } from '@/lib/projects';
import ProjectSection from './ProjectSection';
import MoreBrewing from './MoreBrewing';
import s from './projects.module.css';

gsap.registerPlugin(Draggable, useGSAP);

const chunky = Bagel_Fat_One({ subsets: ['latin'], weight: '400', display: 'swap' });

const TITLE = 'projects';
// each letter's resting wobble
const WOBBLE_Y = [4, -5, 3, -3, 6, -4, 2, -5];
const WOBBLE_R = [-4, 3, -3, 5, -3, 4, -5, 4];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** where a print rests, by how deep it is in the pile */
const pose = (depth: number) =>
  depth === 0
    ? { x: 0, y: 0, rotation: -0.8 }
    : { x: (depth % 2 ? 1 : -1) * (4 + depth * 4), y: depth * 3, rotation: (depth % 2 ? 1 : -1) * (1.2 + depth * 0.65) };

/** how long a print stays on top before the pile turns itself */
const REST_S = 3.6;
/** the first turn comes right after the prints land */
const FIRST_S = 1.5;
/** a mouse resting on the pile only holds it this long */
const STILL_MS = 2500;
/** and how long it is left alone after someone touches it */
const TOUCHED_S = 7;

/** Projects as a pile of prints that turns slowly on its own, or by drag, click or list. */
export default function ProjectsClient() {
  const root = useRef<HTMLDivElement>(null);
  const order = useRef(PRINTS.map((_, i) => i));
  const pile = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const project = PRINTS[top];
  const [paused, setPaused] = useState(false);
  const timer = useRef<gsap.core.Tween | null>(null);
  const holds = useRef({ hover: false, focus: false, away: false, paused: false });

  const prints = () => gsap.utils.toArray<HTMLElement>('[data-print]', root.current);
  const letters = () => gsap.utils.toArray<HTMLElement>('[data-letter]', root.current);

  /** slide every print (except one mid-flight) to its place in the pile */
  const settle = useCallback((skip = -1, duration = 0.5) => {
    const els = prints();
    order.current.forEach((k, depth) => {
      if (k === skip) return;
      gsap.set(els[k], { zIndex: 20 - depth });
      gsap.to(els[k], { ...pose(depth), duration: reduced() ? 0 : duration, ease: 'power3.out', overwrite: true });
    });
  }, []);

  const hop = useCallback((dir: number, slow = false) => {
    const all = letters();
    (dir < 0 ? [...all].reverse() : all).forEach((el, n) => {
      const i = all.indexOf(el);
      gsap.killTweensOf(el);
      gsap
        .timeline({ delay: n * (slow ? 0.06 : 0.025) })
        .to(el, { yPercent: WOBBLE_Y[i] - 11, rotation: WOBBLE_R[i] + dir * 6, y: 0, opacity: 1, duration: slow ? 0.24 : 0.14, ease: 'power2.out' })
        .to(el, { yPercent: WOBBLE_Y[i], rotation: WOBBLE_R[i], duration: slow ? 0.8 : 0.55, ease: 'back.out(3)' });
    });
  }, []);

  /** (re)start the countdown to the next turn, unless something is holding the pile still */
  const wait = useCallback((seconds: number) => {
    timer.current?.kill();
    timer.current = null;
    if (reduced() || Object.values(holds.current).some(Boolean)) return;
    timer.current = gsap.delayedCall(seconds, () => turn.current());
  }, []);

  /** slide a print clear of the pile, then tuck it in at its new depth */
  const fling = useCallback((k: number, dir: number, slow = false) => {
    setTop(order.current[0]);
    if (reduced()) return settle();
    const el = prints()[k];
    const depth = order.current.indexOf(k);
    const out = slow ? 1.1 : 0.32;
    const back = slow ? 1.2 : 0.55;
    hop(dir, slow);
    if (depth) gsap.set(el, { zIndex: 40 });
    gsap
      .timeline({ defaults: { overwrite: 'auto' } })
      .to(el, { x: dir * el.offsetWidth * 1.04, y: -18, rotation: dir * 9, duration: out, ease: slow ? 'sine.inOut' : 'power2.out' })
      // only change places once it is clear of the others, so nothing pops
      .set(el, { zIndex: depth ? 20 - depth : 40 })
      .to(el, { ...pose(depth), duration: back, ease: slow ? 'sine.inOut' : 'power2.inOut' });
    settle(k, slow ? 1.9 : 0.6);
    wait(slow ? REST_S + out + back : TOUCHED_S);
  }, [hop, settle, wait]);

  const next = useCallback((dir = 1, slow = false) => {
    const k = order.current[0];
    order.current = [...order.current.slice(1), k];
    fling(k, dir, slow);
  }, [fling]);

  const pick = useCallback((k: number) => {
    if (k === order.current[0]) return;
    order.current = [k, ...order.current.filter((x) => x !== k)];
    fling(k, 1);
  }, [fling]);

  const turn = useRef(() => {});
  useEffect(() => {
    turn.current = () => next(1, true);
  }, [next]);

  const hold = useCallback((why: keyof typeof holds.current, on: boolean) => {
    if (holds.current[why] === on) return;
    holds.current[why] = on;
    wait(why === 'paused' ? 0.6 : FIRST_S);
  }, [wait]);

  // a moving mouse holds the pile; one that was simply left there doesn't
  const still = useRef(0);
  const onMouse = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    hold('hover', true);
    window.clearTimeout(still.current);
    still.current = window.setTimeout(() => hold('hover', false), STILL_MS);
  };
  const offMouse = () => {
    window.clearTimeout(still.current);
    hold('hover', false);
  };

  // turn only while the pile is on screen and the tab is open
  useEffect(() => {
    let seen = true;
    const update = () => hold('away', !seen || document.hidden);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    }, { threshold: 0.35 });
    io.observe(pile.current!);
    document.addEventListener('visibilitychange', update);
    wait(FIRST_S);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      timer.current?.kill();
    };
  }, [hold, wait]);

  const { contextSafe } = useGSAP(
    () => {
      settle(-1, 0);
      const all = letters();
      gsap.set(all, { yPercent: (i: number) => WOBBLE_Y[i], rotation: (i: number) => WOBBLE_R[i] });
      if (!reduced()) deal();

      const drags = prints().map((el, k) => {
        let lastX = 0;
        let lastT = 0;
        let speed = 0;
        return Draggable.create(el, {
          type: 'x,y',
          zIndexBoost: false,
          allowNativeTouchScrolling: true,
          minimumMovement: 5,
          onPress() {
            if (k !== order.current[0]) return this.endDrag(this.pointerEvent);
            gsap.killTweensOf(el);
            gsap.set(el, { zIndex: 40 });
            timer.current?.kill();
          },
          onDragStart() {
            lastX = this.x;
            lastT = performance.now();
            speed = 0;
          },
          onDrag() {
            const now = performance.now();
            if (now > lastT) speed = 0.6 * speed + (0.4 * (this.x - lastX)) / (now - lastT);
            lastX = this.x;
            lastT = now;
            gsap.set(el, { rotation: -0.8 + this.x * 0.035 });
          },
          onDragEnd() {
            if (Math.abs(this.x) > 90 || Math.abs(speed) > 0.6) next(Math.sign(this.x) || 1);
            else {
              settle();
              wait(TOUCHED_S);
            }
          },
          onClick: () => next(1),
        })[0];
      });
      return () => drags.forEach((d) => d.kill());
    },
    { scope: root }
  );

  /** prints drop onto the page and the title pops up */
  function deal() {
    gsap.fromTo(prints(), { y: () => -window.innerHeight, opacity: 1 }, { y: (k: number) => pose(order.current.indexOf(k)).y, duration: 0.55, delay: 0.05, ease: 'power3.out', stagger: { each: 0.05, from: 'end' }, overwrite: 'auto' });
    gsap.fromTo(letters(), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.025 });
  }

  // clicking "projects" while already here pours again and re-deals the pile
  useEffect(() => {
    const again = contextSafe(deal);
    window.addEventListener(POURED, again);
    return () => window.removeEventListener(POURED, again);
  });

  // only the print on top plays
  useEffect(() => {
    root.current?.querySelectorAll<HTMLVideoElement>('[data-print] video').forEach((v, k) => {
      if (k === top && !reduced()) v.play().catch(() => {});
      else v.pause();
    });
  }, [top]);

  return (
    <div ref={root} id="projects-page" className={s.page}>
      <main>
        <section className={s.hero}>
          <h1 className={`${s.title} ${chunky.className}`} aria-label={TITLE}>
            {[...TITLE].map((c, i) => (
              <span key={i} data-letter aria-hidden="true">{c}</span>
            ))}
          </h1>

          <div className={s.row} onPointerMove={onMouse} onPointerLeave={offMouse} onFocus={(e) => hold('focus', e.target.matches(':focus-visible'))} onBlur={() => hold('focus', false)}>
            <div>
              <div key={top} className={s.now}>
                <p>{project.blurb}</p>
                <small>{project.tags.join(', ')}</small>
                <div className={s.links}>
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">See the code</a>}
                  <a href={`#project-${project.number}`}>Read more</a>
                </div>
              </div>
              <ul className={s.list}>
                {PRINTS.map((p, k) => (
                  <li key={p.number}>
                    <button type="button" onClick={() => pick(k)} aria-current={k === top || undefined} className={`${s.item} ${k === top ? s.on : ''}`}>
                      <span className={s.thumb}><Image src={p.clip!.poster} alt="" width={134} height={84} /></span>
                      <span><strong>{p.title}</strong><small>{p.kicker}</small></span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div ref={pile} className={s.pile}>
              {PRINTS.map((p, k) => (
                <div key={p.number} data-print aria-hidden={k !== top} className={s.print} style={{ zIndex: 20 - k }}>
                  <div className={s.media}>
                    <video src={p.clip!.src} poster={p.clip!.poster} muted loop playsInline preload={k === top ? 'auto' : 'metadata'} aria-label={`${p.title} clip`} />
                  </div>
                  <div className={s.label}>
                    <div><span>{p.kicker}</span><b>{p.title}</b></div>
                    <i aria-hidden="true">→</i>
                  </div>
                </div>
              ))}
              <p className={s.hint}>
                Drag or click to flip through
                <button
                  type="button"
                  onClick={() => {
                    setPaused(!paused);
                    hold('paused', !paused);
                  }}
                >
                  {paused ? 'Play' : 'Pause'}
                </button>
              </p>
            </div>
          </div>
          <a
            href={`#project-${PRINTS[0].number}`}
            aria-label="scroll to the first project"
            className={`group ${s.down}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(`project-${PRINTS[0].number}`)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
            }}
          >
            {/* same mouse as the homepage hero */}
            <span aria-hidden="true" className="relative block h-[2.6rem] w-[1.6rem] rounded-full border-2 border-current opacity-80 transition-opacity group-hover:opacity-100">
              <span className="absolute left-1/2 top-[0.45rem] h-[0.5rem] w-[0.2rem] -translate-x-1/2 rounded-full bg-current motion-safe:animate-[scroll-cue_1.6s_ease-in-out_infinite]" />
            </span>
            <span className="font-mono text-[0.62rem] tracking-[0.22em] opacity-80">SCROLL</span>
          </a>
        </section>

        {PRINTS.map((p, i) => (
          <ProjectSection key={p.number} project={p} index={i} font={chunky.className} />
        ))}
        <MoreBrewing font={chunky.className} />
      </main>
      <footer className={s.foot}><FooterBottom /></footer>
    </div>
  );
}
