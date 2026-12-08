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
 * Desktop landing page: one pinned stage, a different hand-off between each stop.
 *  hero → experience   zoom into the "now" ticket taped to the espresso machine until it is the corkboard
 *  experience          tickets slide through the corkboard frame
 *  → out & about       short sideways pan to the board next door
 *  → projects          the menu board drops in on its hooks and swings to a stop
 *  → skills            pull back: the menu board shrinks into the pantry's chalkboard
 * Phones only get the hero (children). Reduced motion: the sections just stack.
 */

/** wooden post between the corkboard and the community board */
function Post() {
  return (
    <div
      aria-hidden
      className="relative hidden h-full w-[3vw] shrink-0 desktop:block"
      style={{
        background:
          'linear-gradient(90deg,#3d2b1f,#6b4f3a 18%,#7d5c42 50%,#6b4f3a 82%,#3d2b1f), repeating-linear-gradient(180deg,#0000 0 2.2rem,#0000001a 2.2rem 2.3rem)',
        backgroundBlendMode: 'multiply',
      }}
    />
  );
}

const LAYER = 'desktop:absolute desktop:inset-0 desktop:h-screen desktop:w-screen desktop:overflow-hidden desktop:motion-reduce:relative';
const PANEL = 'relative h-screen w-screen shrink-0 overflow-hidden';

export default function LandingWall({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const pairRef = useRef<HTMLDivElement>(null);
  const railTrack = useRef<HTMLDivElement>(null);
  const projRef = useRef<HTMLDivElement>(null);
  const projWallRef = useRef<HTMLDivElement>(null);
  const pantryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        const root = rootRef.current;
        const hero = heroRef.current;
        const pair = pairRef.current;
        const rail = railTrack.current;
        const proj = projRef.current;
        const projWall = projWallRef.current;
        const pantry = pantryRef.current;
        if (!root || !hero || !pair || !rail || !proj || !projWall || !pantry) return;
        const board = proj.querySelector<HTMLElement>('[data-board]');
        const heroTicket = hero.querySelector<HTMLElement>('[data-hero-zoom]');
        const chalk = pantry.querySelector<HTMLElement>('nav[aria-label="pick a role"]');
        if (!board) return;

        const vw = () => window.innerWidth;
        const vh = () => window.innerHeight;
        const railPan = () => Math.max(0, rail.scrollWidth - vw());
        const pairShift = () => pair.scrollWidth - vw();

        // measured before anything moves
        const hr = (heroTicket ?? hero).getBoundingClientRect();
        const heroOrigin = `${hr.left + hr.width / 2}px ${hr.top + hr.height / 2}px`;
        const heroZoom = Math.min(2.4, (vw() / Math.max(hr.width, 1)) * 1.1);
        const br = board.getBoundingClientRect();
        const cr = chalk?.getBoundingClientRect();
        const shrink = cr ? cr.width / br.width : 0.3;
        const toChalk = cr ? { x: cr.left - br.left, y: cr.top - br.top } : { x: -br.left, y: 0 };

        // keep every moving layer on its own GPU layer so the browser never re-rasterizes mid-scroll
        gsap.set([hero, pair, board, pantry, projWall], { willChange: 'transform, opacity', force3D: true });
        gsap.set([pair, projWall, pantry], { autoAlpha: 0 });
        gsap.set(board, { autoAlpha: 0, y: -vh() * 1.1, rotation: -7, transformOrigin: '50% 0%' });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => '+=' + Math.round(vh() * tl.duration()),
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.to({}, { duration: 0.3 })
          // 1. zoom into the taped ticket; the corkboard takes over mid-zoom
          .addLabel('zoom')
          .to(hero, { scale: heroZoom, transformOrigin: heroOrigin, duration: 0.8, ease: 'power2.in' }, 'zoom')
          .fromTo(pair, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 'zoom+=0.4')
          .set(hero, { autoAlpha: 0 })
          .to({}, { duration: 0.2 })
          // 2. tickets slide through the frame
          .to(rail, { x: () => -railPan(), duration: railPan() / vh() })
          .to({}, { duration: 0.3 })
          // 3. sideways pan to the community board
          .to(pair, { x: () => -pairShift(), duration: pairShift() / vh(), ease: 'power1.inOut' })
          .to({}, { duration: 0.35 })
          // 4. the menu board drops in, the wall behind it changes, it swings to a stop
          .addLabel('drop')
          .set(board, { autoAlpha: 1 }, 'drop')
          .to(board, { y: 0, rotation: 4, duration: 0.45, ease: 'power2.in' }, 'drop')
          .to(projWall, { autoAlpha: 1, duration: 0.35 }, 'drop+=0.15')
          .to(board, { rotation: -2.5, duration: 0.14, ease: 'sine.inOut' })
          .to(board, { rotation: 1.2, duration: 0.11, ease: 'sine.inOut' })
          .to(board, { rotation: 0, duration: 0.09, ease: 'sine.out' })
          .set(pair, { autoAlpha: 0 })
          .to({}, { duration: 0.35 })
          // 5. pull back: the board shrinks into the pantry's chalkboard menu
          .addLabel('pull')
          .to(board, { x: toChalk.x, y: toChalk.y, scale: shrink, transformOrigin: '0% 0%', duration: 0.6, ease: 'power2.inOut' }, 'pull')
          .fromTo(
            pantry,
            { autoAlpha: 0, scale: 1.25 },
            { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.inOut', transformOrigin: cr ? `${cr.left + cr.width / 2}px ${cr.top + cr.height / 2}px` : '50% 50%' },
            'pull',
          )
          .to(projWall, { autoAlpha: 0, duration: 0.3 }, 'pull+=0.2')
          .to(board, { autoAlpha: 0, duration: 0.15 }, 'pull+=0.5')
          .to({}, { duration: 0.3 });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([hero, pair, rail, projWall, pantry, board], { clearProps: 'all' });
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="relative desktop:h-screen desktop:overflow-hidden desktop:motion-reduce:h-auto">
      <div ref={heroRef} data-night-scene className={`${LAYER} desktop:z-[1]`}>{children}</div>

      {/* corkboard + community board share one wall, side by side */}
      <div ref={pairRef} data-night-scene className="hidden desktop:absolute desktop:left-0 desktop:top-0 desktop:z-[2] desktop:flex desktop:h-screen desktop:w-max desktop:motion-reduce:relative desktop:motion-reduce:h-auto desktop:motion-reduce:w-full desktop:motion-reduce:flex-col">
        <section id="experience" aria-label="experience and education" className={PANEL}>
          <TicketRail trackRef={railTrack} />
        </section>
        <Post />
        <div className={PANEL}>
          <OutAndAbout />
        </div>
      </div>

      <section
        ref={projRef}
        data-night-scene
        id="projects"
        aria-label="projects"
        className={`hidden desktop:flex ${LAYER} desktop:pointer-events-none desktop:z-[4] flex-col justify-center`}
      >
        {/* sage wall with a green wainscot; fades in behind the board as it drops */}
        <div ref={projWallRef} aria-hidden data-night-surface="wall" className="absolute inset-0" style={{ background: 'linear-gradient(#cfdcc1, #c3d3b3)' }}>
          <div data-night-surface="wainscot" className="absolute inset-x-0 bottom-0 h-[22%] border-t-[0.6rem] border-[#f3efe2]" style={{ background: 'repeating-linear-gradient(90deg,#3f6b37 0 9.5rem,#355d2f 9.5rem 10rem)' }} />
        </div>
        <div className="pointer-events-none relative -mt-[4vh] [&_[data-board]]:pointer-events-auto">
          <ProjectsMenu />
        </div>
      </section>

      <div ref={pantryRef} data-night-scene id="skills" className={`hidden desktop:block ${LAYER} desktop:z-[3]`}>
        <SkillsPantry inWall />
      </div>
    </div>
  );
}
