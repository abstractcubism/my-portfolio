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

/** Projects as a pile of prints: flick the top one away, or pick from the list. */
export default function ProjectsClient() {
  const root = useRef<HTMLDivElement>(null);
  const order = useRef(PRINTS.map((_, i) => i));
  const [top, setTop] = useState(0);
  const project = PRINTS[top];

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

  const hop = useCallback((dir: number) => {
    const all = letters();
    (dir < 0 ? [...all].reverse() : all).forEach((el, n) => {
      const i = all.indexOf(el);
      gsap.killTweensOf(el);
      gsap
        .timeline({ delay: n * 0.025 })
        .to(el, { yPercent: WOBBLE_Y[i] - 11, rotation: WOBBLE_R[i] + dir * 6, y: 0, opacity: 1, duration: 0.14, ease: 'power2.out' })
        .to(el, { yPercent: WOBBLE_Y[i], rotation: WOBBLE_R[i], duration: 0.55, ease: 'back.out(3)' });
    });
  }, []);

  /** fling a print out to the side, then drop it at its new depth */
  const fling = useCallback((k: number, dir: number) => {
    setTop(order.current[0]);
    if (reduced()) return settle();
    hop(dir);
    const el = prints()[k];
    const depth = order.current.indexOf(k);
    if (depth) gsap.set(el, { zIndex: 40 });
    gsap.to(el, {
      x: dir * el.offsetWidth * 0.8,
      y: -14,
      rotation: dir * 13,
      duration: 0.26,
      ease: 'power1.out',
      overwrite: true,
      onComplete: () => {
        gsap.set(el, { zIndex: depth ? 20 - depth : 40 });
        gsap.to(el, { ...pose(depth), duration: 0.5, ease: 'power3.inOut' });
      },
    });
    settle(k);
  }, [hop, settle]);

  const next = useCallback((dir = 1) => {
    const k = order.current[0];
    order.current = [...order.current.slice(1), k];
    fling(k, dir);
  }, [fling]);

  const pick = useCallback((k: number) => {
    if (k === order.current[0]) return;
    order.current = [k, ...order.current.filter((x) => x !== k)];
    fling(k, 1);
  }, [fling]);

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
            gsap.set(el, { zIndex: 40 });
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
            else settle();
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
    gsap.fromTo(prints(), { y: () => -window.innerHeight, opacity: 1 }, { y: (k: number) => pose(order.current.indexOf(k)).y, duration: 0.7, delay: 0.25, ease: 'power3.out', stagger: { each: 0.08, from: 'end' }, overwrite: 'auto' });
    gsap.fromTo(letters(), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: 'back.out(2)', stagger: 0.035 });
  }

  // clicking "projects" while already here pours again and re-deals the pile
  useEffect(() => {
    const again = contextSafe(deal);
    window.addEventListener(POURED, again);
    return () => window.removeEventListener(POURED, again);
  });

  // the homepage menu links straight to a project, e.g. /projects#project-02
  useEffect(() => {
    const fromHash = () => {
      const k = PRINTS.findIndex((p) => `#project-${p.number}` === window.location.hash);
      if (k > 0) pick(k);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [pick]);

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

          <div className={s.row}>
            <div>
              <div className={s.now} aria-live="polite">
                <p>{project.blurb}</p>
                <small>{project.tags.join(', ')}</small>
                <div className={s.links}>
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">See the code</a>}
                  <a href="#story">Read more</a>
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

            <div className={s.pile}>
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
              <p className={s.hint}>Drag the pile for the next one</p>
            </div>
          </div>
        </section>

        <section id="story" className={s.story}>
          <div className={s.storyIn}>
            <div className={s.big}>
              {project.title === 'reroot' ? (
                <Image src="/rerootPresentation.JPEG" alt="the reroot team pitching on stage at Techstart" width={1450} height={1260} />
              ) : (
                <Image src={project.clip!.poster} alt={project.title} width={1200} height={750} />
              )}
            </div>
            <div>
              <h2 className={chunky.className}>{project.headline}</h2>
              <p>{project.details}</p>
              {project.github && (
                <a className={s.cta} href={project.github} target="_blank" rel="noopener noreferrer">
                  See the {project.title} code
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className={s.foot}><FooterBottom /></footer>
    </div>
  );
}
