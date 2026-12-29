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
 *  → projects          the corkboard swings away, the menu board drops in and swings to a stop
 *  → skills            the menu board swings off, the punch cards slide up from the counter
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
        if (!board) return;

        const vw = () => window.innerWidth;
        const vh = () => window.innerHeight;
        const railPan = () => Math.max(0, rail.scrollWidth - vw());
        const pairShift = () => pair.scrollWidth - vw();

        // measured before anything moves
        const hr = (heroTicket ?? hero).getBoundingClientRect();
        const heroOrigin = `${hr.left + hr.width / 2}px ${hr.top + hr.height / 2}px`;
        const heroZoom = Math.min(1.6, (vw() / Math.max(hr.width, 1)) * 0.6);

        // keep every moving layer on its own GPU layer so the browser never re-rasterizes mid-scroll
        gsap.set([hero, pair, board, pantry, projWall], { willChange: 'transform, opacity', force3D: true });
        gsap.set([pair, projWall, pantry], { autoAlpha: 0 });
        gsap.set(pantry, { y: () => vh() });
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
          .set(hero, { autoAlpha: 0, willChange: 'auto' })
          .to({}, { duration: 0.2 })
          // 2. tickets slide through the frame
          .addLabel('railStart')
          .to(rail, { x: () => -railPan(), duration: railPan() / vh() }, 'railStart')
          // the tickets (and the photos clipped to them) swing as they slide past the frame:
          // one smooth keyframed swing that lasts exactly as long as the pan, so scrubbing stays steady
          .to(
            rail.querySelectorAll('[data-ticket-card]'),
            {
              keyframes: { rotation: [0, 7, -6, 6, -5, 3, -2, 1, 0] },
              ease: 'none',
              transformOrigin: '50% 0%',
              duration: railPan() / vh(),
            },
            'railStart',
          )
          // the photos clipped to the tickets: a looser, bigger pendulum than the receipts
          .to(
            rail.querySelectorAll('[data-photo-attach]'),
            {
              keyframes: { rotation: [0, -11, 9, -8, 6, -4, 3, -1, 0] },
              ease: 'none',
              transformOrigin: '50% 0%',
              duration: railPan() / vh(),
            },
            'railStart',
          )
          .to({}, { duration: 0.3 })
          // 3. sideways pan to the community board
          .to(pair, { x: () => -pairShift(), duration: pairShift() / vh(), ease: 'power1.inOut' })
          .to({}, { duration: 0.35 })
          // 4. the corkboard and community board swing up off the wall; the menu board drops in and swings to a stop
          .addLabel('drop')
          .to(pair, { yPercent: -100, rotation: -4, transformOrigin: '50% 0%', duration: 0.6, ease: 'power2.in' }, 'drop')
          .set(pair, { autoAlpha: 0 }, 'drop+=0.6')
          .set(board, { autoAlpha: 1 }, 'drop+=0.3')
          .to(board, { y: 0, rotation: 4, duration: 0.45, ease: 'power2.in' }, 'drop+=0.3')
          .to(projWall, { autoAlpha: 1, duration: 0.35 }, 'drop+=0.45')
          .to(board, { rotation: -2.5, duration: 0.14, ease: 'sine.inOut' })
          .to(board, { rotation: 1.2, duration: 0.11, ease: 'sine.inOut' })
          .to(board, { rotation: 0, duration: 0.09, ease: 'sine.out' })
          .to({}, { duration: 0.35 })
          // 5. the menu board swings off the top; the punch cards slide up from the counter
          .addLabel('cards')
          .to(board, { yPercent: -120, rotation: -6, transformOrigin: '50% 0%', duration: 0.6, ease: 'power2.in' }, 'cards')
          .to(projWall, { autoAlpha: 0, duration: 0.3 }, 'cards+=0.3')
          .set(board, { autoAlpha: 0 }, 'cards+=0.6')
          .fromTo(pantry, { autoAlpha: 0, y: () => vh() }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 'cards+=0.2')
          .to({}, { duration: 0.5 })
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
        <SkillsPantry />
      </div>
    </div>
  );
}
