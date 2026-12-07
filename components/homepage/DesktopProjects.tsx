'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectsMenu from './ProjectsMenu';
import TicketRail from './TicketRail';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function DesktopProjects() {
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const railTrack = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = stageRef.current;
    if (!section) return;
    const mm = gsap.matchMedia(section);

    // Tablet and up: the menu board comes off its hooks (hinged on the left,
    // swings, then drops) and lands us on a close-up of the order rail, which
    // then pans right through the whole timeline as you scroll.
    mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
      const stage = stageRef.current;
      const rail = railRef.current;
      const railInner = railTrack.current;
      const board = section.querySelector<HTMLElement>('[data-board]');
      const heading = section.querySelector<HTMLElement>('[data-projects-heading]');
      if (!stage || !rail || !railInner || !board) return;

      const panDistance = () => Math.max(0, railInner.scrollWidth - window.innerWidth);
      const vh = () => window.innerHeight;

      // Durations are in viewport heights of scroll; the pan is panDistance/vh
      // so the rail moves 1:1 with the wheel.
      const pan = () => panDistance() / vh();
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: () => 'top ' + 4 * parseFloat(getComputedStyle(document.documentElement).fontSize) + 'px', // right under the navbar, where the gallery hand-off leaves it
          end: () => '+=' + Math.round(vh() * 1.55 + panDistance()),
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.set(board, { transformOrigin: '1.5rem 1.5rem' });
      tl.to({}, { duration: 0.15 }) // a beat to read the menu
        // right hook gives: the board drops onto its left hook and swings
        .to(board, { rotation: 26, duration: 0.22, ease: 'power2.in' })
        .to(board, { rotation: 15, duration: 0.14, ease: 'sine.inOut' })
        .to(board, { rotation: 22, duration: 0.11, ease: 'sine.inOut' })
        .to(board, { rotation: 18, duration: 0.08, ease: 'sine.inOut' })
        .addLabel('fall')
        // left hook gives too: it falls out of frame
        .to(board, { y: () => vh() * 1.3, rotation: 64, duration: 0.4, ease: 'power2.in' }, 'fall')
        .to(heading, { opacity: 0, y: -20, duration: 0.15 }, 'fall')
        .set(board, { autoAlpha: 0 }, 'fall+=0.4')
        // behind it: the rail, close up
        .fromTo(rail, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power1.out' }, 'fall-=0.12')
        .to(railInner, { x: () => -panDistance(), duration: pan }, 'fall+=0.75') // a beat on the full board before it starts to pan
        .to({}, { duration: 0.1 }); // settle on the last ticket

      // Tickets swing on their clips as the rail pans: each is a damped
      // pendulum pushed by the rail's speed and acceleration.
      const cards = gsap.utils.toArray<HTMLElement>('[data-ticket-card]', rail);
      const setRot = cards.map((c) => gsap.quickSetter(c, 'rotation', 'deg'));
      const swing = cards.map((_, i) => ({ a: 0, v: 0, k: 0.03 + (i % 3) * 0.005 }));
      let prevX = 0;
      let prevVx = 0;
      const tick = () => {
        const x = Number(gsap.getProperty(railInner, 'x')) || 0;
        const vx = x - prevX;
        const ax = vx - prevVx;
        prevX = x;
        prevVx = vx;
        swing.forEach((s, i) => {
          // gentle: small push, heavy damping, a few degrees at most
          s.v += -s.k * s.a - 0.16 * s.v + 0.025 * ax + 0.0015 * vx;
          const a = gsap.utils.clamp(-5, 5, s.a + s.v);
          if (Math.abs(a) < 0.02 && Math.abs(s.v) < 0.02) {
            if (s.a !== 0) setRot[i](0);
            s.a = s.v = 0;
            return;
          }
          s.a = a;
          setRot[i](Math.round(a * 20) / 20);
        });
      };
      const swingST = ScrollTrigger.create({
        trigger: stage,
        start: () => 'top ' + 4 * parseFloat(getComputedStyle(document.documentElement).fontSize) + 'px',
        end: () => '+=' + Math.round(vh() * 1.55 + panDistance()),
        onToggle: ({ isActive }) => {
          prevX = Number(gsap.getProperty(railInner, 'x')) || 0;
          prevVx = 0;
          if (isActive) gsap.ticker.add(tick);
          else gsap.ticker.remove(tick);
        },
      });

      return () => {
        gsap.ticker.remove(tick);
        swingST.kill();
        gsap.set(cards, { clearProps: 'transform' });
        tl.scrollTrigger?.kill();
        tl.kill();
        gsap.set([board, heading, rail, railInner], { clearProps: 'all' });
      };
    });

    return () => mm.revert();
  }, { scope: stageRef });

  return (
    <div
      ref={stageRef}
      className="hidden desktop:relative desktop:flex desktop:min-h-[calc(100vh-4rem)] desktop:flex-col desktop:justify-center desktop:bg-[var(--background)] desktop:motion-reduce:py-20"
    >
      {/* Section label */}
      <div data-projects-heading className="relative left-0 right-0 z-10 pointer-events-none px-6 pt-4 md:pt-0">
        <div className="max-w-5xl md:max-w-6xl md:px-6 mx-auto">
          <h2
            className="text-[var(--foreground)] leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-0.01em',
            }}
          >
            projects
          </h2>
        </div>
      </div>
      <div className="relative z-[8] pt-8">
        <ProjectsMenu />
      </div>

      <div
        ref={railRef}
        className="absolute inset-0 z-[7] opacity-0 motion-reduce:relative motion-reduce:mt-16 motion-reduce:h-[38rem] motion-reduce:opacity-100"
      >
        <TicketRail trackRef={railTrack} />
      </div>
    </div>
  );
}
