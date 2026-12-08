'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import TicketRail from './TicketRail';
import OutAndAbout from './OutAndAbout';
import ProjectsMenu from './ProjectsMenu';
import SkillsPantry from './SkillsPantry';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Desktop landing page = one long café wall you walk along.
 * hero (counter) → experience (corkboard; its tickets pan inside the frame)
 * → out & about (community board) → projects (menu board) → skills (pantry).
 * Every hand-off is the same sideways pan with a short pause at each stop,
 * so there is only one kind of motion on the page.
 * Phones only get the hero (children); everything else is desktop-only.
 */

/** wooden post between two stretches of wall */
function Post() {
  return (
    <div
      aria-hidden
      className="relative hidden h-full w-[3vw] shrink-0 desktop:block"
      style={{
        background:
          'linear-gradient(90deg,#3d2b1f,#6b4f3a 18%,#7d5c42 50%,#6b4f3a 82%,#3d2b1f), repeating-linear-gradient(180deg,#0000 0 2.2rem,#0000001a 2.2rem 2.3rem)',
        backgroundBlendMode: 'multiply',
        boxShadow: '0 0 1.4rem rgba(40,25,10,0.45)',
      }}
    />
  );
}

const PANEL = 'relative h-screen w-screen shrink-0 overflow-hidden';

export default function LandingWall({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const railTrack = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        const root = rootRef.current;
        const wall = wallRef.current;
        const rail = railTrack.current;
        if (!root || !wall || !rail) return;

        const stops = gsap.utils.toArray<HTMLElement>('[data-stop]', wall);
        const vw = () => window.innerWidth;
        const vh = () => window.innerHeight;
        const x = (i: number) => -stops[i].offsetLeft;
        const railPan = () => Math.max(0, rail.scrollWidth - vw());

        // durations are in viewport-heights of scroll; moves run 1:1 with the wheel
        const HOLD = 0.35;
        const move = (from: number, to: number) => Math.abs(x(to) - x(from)) / vh();

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => '+=' + Math.round(vh() * tl.duration()),
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to({}, { duration: HOLD }) // hero
          .to(wall, { x: () => x(1), duration: () => move(0, 1), ease: 'power1.inOut' }) // → corkboard
          .to({}, { duration: HOLD * 0.6 })
          .to(rail, { x: () => -railPan(), duration: () => railPan() / vh() }) // tickets slide through the frame
          .to({}, { duration: HOLD })
          .to(wall, { x: () => x(2), duration: () => move(1, 2), ease: 'power1.inOut' }) // → out & about
          .to({}, { duration: HOLD })
          .to(wall, { x: () => x(3), duration: () => move(2, 3), ease: 'power1.inOut' }) // → projects
          .to({}, { duration: HOLD })
          .to(wall, { x: () => x(4), duration: () => move(3, 4), ease: 'power1.inOut' }) // → skills
          .to({}, { duration: HOLD * 0.6 });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([wall, rail], { clearProps: 'transform' });
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="relative desktop:h-screen desktop:overflow-hidden desktop:motion-reduce:h-auto">
      <div
        ref={wallRef}
        className="desktop:flex desktop:h-screen desktop:w-max desktop:will-change-transform desktop:motion-reduce:h-auto desktop:motion-reduce:w-full desktop:motion-reduce:flex-col"
      >
        <div data-stop className="desktop:relative desktop:h-screen desktop:w-screen desktop:shrink-0 desktop:overflow-hidden">
          {children}
        </div>
        <Post />
        <section data-stop id="experience" aria-label="experience and education" className={`hidden desktop:block ${PANEL}`}>
          <TicketRail trackRef={railTrack} />
        </section>
        <Post />
        <div data-stop className={`hidden desktop:block ${PANEL}`}>
          <OutAndAbout />
        </div>
        <Post />
        <section data-stop id="projects" aria-label="projects" className={`hidden desktop:flex ${PANEL} flex-col justify-center`} style={{ background: 'linear-gradient(#cfdcc1, #c3d3b3)' }}>
          {/* sage wall with a green wainscot, so the menu board hangs on a real wall */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[22%] border-t-[0.6rem] border-[#f3efe2]" style={{ background: 'repeating-linear-gradient(90deg,#3f6b37 0 9.5rem,#355d2f 9.5rem 10rem)' }} />
          <div className="relative -mt-[4vh]">
            <ProjectsMenu />
          </div>
        </section>
        <Post />
        <div data-stop id="skills" className={`hidden desktop:block ${PANEL}`}>
          <SkillsPantry inWall />
        </div>
      </div>
    </div>
  );
}
