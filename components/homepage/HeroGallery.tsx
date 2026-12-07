'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type GalleryPhoto = {
  src: string;
  caption: string;
  w: number;
  h: number;
  /** 3 = closest to the viewer, 1 = furthest back */
  layer: 1 | 2 | 3;
  /** position + width (in vw) for the scattered layout */
  pos: React.CSSProperties;
  width: number;
  rot: number;
};

// Professional photos only (Leah will add more later).
const PHOTOS: GalleryPhoto[] = [
  { src: '/me.jpg', caption: 'leah :)', w: 3648, h: 2432, layer: 3, pos: { left: '7%', top: '12%' }, width: 15, rot: -4 },
  { src: '/microsoftAI.jpg', caption: 'microsoft ai conference 2026', w: 2048, h: 1536, layer: 1, pos: { left: '34%', top: '4%' }, width: 15, rot: -2 },
  { src: '/startup2025CloseUp.jpg', caption: 'startup grind 2025', w: 3600, h: 2400, layer: 2, pos: { right: '31%', top: '9%' }, width: 12, rot: 5 },
  { src: '/bloomberg.jpg', caption: 'bloomberg: women in data 2025', w: 2000, h: 1333, layer: 3, pos: { right: '7%', top: '16%' }, width: 16, rot: 4 },
  { src: '/rerootPresentation.JPEG', caption: 'techstart competition 2026', w: 1450, h: 1260, layer: 2, pos: { left: '13%', bottom: '9%' }, width: 14, rot: -6 },
  { src: '/startup2025.jpg', caption: 'startup grind 2025', w: 3600, h: 2399, layer: 1, pos: { left: '41%', bottom: '5%' }, width: 13, rot: 3 },
  { src: '/macys.jpg', caption: "macy's mtech", w: 1200, h: 1600, layer: 2, pos: { left: '25%', top: '13%' }, width: 11, rot: 3 },
  { src: '/oitTeam.jpg', caption: 'rutgers oit help desk', w: 1100, h: 643, layer: 1, pos: { left: '17%', top: '46%' }, width: 15, rot: -3 },
  { src: '/google.jpg', caption: 'google', w: 960, h: 1280, layer: 2, pos: { right: '24%', top: '42%' }, width: 11, rot: -4 },
  { src: '/microsoftRSVP.jpg', caption: 'microsoft 2024', w: 4032, h: 3024, layer: 3, pos: { right: '11%', bottom: '7%' }, width: 15, rot: -3 },
];

// How far back each layer starts. Front layer starts closest.
const START_Z: Record<GalleryPhoto['layer'], number> = { 3: -700, 2: -1300, 1: -1900 };

/**
 * Wraps the hero. On sm+ the hero is pinned and, as you scroll, it falls
 * back and fades while photos fly out of the distance past the viewer,
 * then hands off straight to the projects section.
 */
export default function HeroGallery({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop / tablet: pinned hero → photo fly-through transition.
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-zoom-item]');

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top', // the root sits at the very top (navbar overlays it)
            end: '+=200%',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Hand-off: for the last half of the pin the projects section sits
        // exactly where it will rest (its upward scroll is cancelled out) and
        // fades/zooms in behind the last photos, so the page never looks like
        // it is scrolling. When the pin releases it is already in place.
        const projects = document.getElementById('projects');
        let handoff: ScrollTrigger | undefined;
        let onRefresh: (() => void) | undefined;
        let onRefreshInit: (() => void) | undefined;
        if (projects) {
          // The top bar is gone by now (the sticker dock takes over at the bottom), so
          // projects sits flush with the top of the screen.
          const navbarHeight = () => 0;
          // Pull projects up so that, the moment the pin releases, its top sits
          // right under the navbar. The pin end only depends on content above
          // projects, so this can be re-measured after every refresh.
          let realigning = false;
          const align = () => {
            const st = tl.scrollTrigger;
            if (!st) return;
            const cur = parseFloat(getComputedStyle(projects).marginTop) || 0;
            // measure untransformed (the fade-in scale would skew the top edge)
            const prev = projects.style.transform;
            projects.style.transform = 'none';
            const naturalDocTop = projects.getBoundingClientRect().top + window.scrollY - cur;
            projects.style.transform = prev;
            const next = Math.round(st.end + navbarHeight() - naturalDocTop);
            if (Math.abs(next - cur) > 1) {
              gsap.set(projects, { marginTop: next });
              if (!realigning) {
                realigning = true;
                ScrollTrigger.refresh();
                realigning = false;
              }
            }
          };
          const place = () => {
            const st = tl.scrollTrigger;
            if (!st) return;
            const mid = st.start + (st.end - st.start) / 2;
            const v = window.scrollY;
            const q = gsap.utils.clamp(0, 1, (v - mid) / (st.end - mid));
            const shown = gsap.utils.clamp(0, 1, q / 0.45);
            // Cancel the scroll so the section holds still (top under the navbar)
            // until the pin ends. Measured, because content after a pinned
            // element can sit a few px differently while the pin is active.
            let y = 0;
            if (v >= mid && v < st.end) {
              gsap.set(projects, { y: 0, scale: 1 });
              y = navbarHeight() - projects.getBoundingClientRect().top;
            }
            if (v >= st.end) {
              // past the hand-off: no transform left behind, so the pin
              // inside projects (menu board → timeline rail) works
              gsap.set(projects, { clearProps: 'transform,opacity' });
              return;
            }
            gsap.set(projects, {
              y,
              opacity: v < mid ? 0 : shown,
              scale: 0.94 + 0.06 * shown,
              transformOrigin: `50% ${Math.round(window.innerHeight * 0.4)}px`, // the visible top screen, not the whole (tall) section
            });
          };
          onRefresh = () => { align(); place(); };
          handoff = ScrollTrigger.create({
            start: () => tl.scrollTrigger?.start ?? 0,
            end: () => (tl.scrollTrigger?.end ?? 0) + 2,
            onUpdate: place,
          });
          // measure pins with projects untransformed (the pin inside projects
          // would otherwise freeze at the hand-off's 0.94 scale)
          onRefreshInit = () => { gsap.set(projects, { clearProps: 'transform' }); };
          ScrollTrigger.addEventListener('refreshInit', onRefreshInit);
          ScrollTrigger.addEventListener('refresh', onRefresh);
          ScrollTrigger.refresh();
        }

        // The pin wrapper overlaps the projects section too; let clicks fall through
        // it (the hero itself opts back in with pointer-events-auto).
        const spacer = rootRef.current?.parentElement;
        if (spacer?.classList.contains('pin-spacer')) spacer.style.pointerEvents = 'none';

        // Tell the navbar to hold the sticker dock until the photos have
        // cleared out, so it doesn't fall through the fly-through.
        const markNavHold = () => {
          const st = tl.scrollTrigger;
          if (!st) return;
          document.documentElement.dataset.navHold = String(Math.round(st.start + (st.end - st.start) * 0.62));
          window.dispatchEvent(new Event('scroll'));
        };
        ScrollTrigger.addEventListener('refresh', markNavHold);
        markNavHold();

        // keep the timeline one unit long so tweens map onto the whole pin
        tl.to({}, { duration: 1 }, 0);

        // Hero recedes.
        tl.to(sceneRef.current, { scale: 0.86, opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power1.in' }, 0);
        // once gone, the hero must not catch clicks meant for the projects underneath
        tl.set(sceneRef.current, { pointerEvents: 'none' }, 0.35);

        items.forEach((item) => {
          const layer = Number(item.dataset.layer) as GalleryPhoto['layer'];
          const startZ = START_Z[layer] - 500;
          const endZ = startZ + 2700;
          // photos clear out before the projects section rises underneath (last half of the pin)
          const fadeOutAt = 0.6 - (3 - layer) * 0.04;

          gsap.set(item, { z: startZ, opacity: 0 });
          tl.to(item, { z: endZ, duration: 0.8 }, 0);
          tl.to(item, { opacity: 1, duration: 0.25, ease: 'power1.out' }, 0.05 + (3 - layer) * 0.04);
          tl.to(item, { opacity: 0, duration: 0.12, ease: 'power1.in' }, fadeOutAt);
        });

        return () => {
          ScrollTrigger.removeEventListener('refresh', markNavHold);
          delete document.documentElement.dataset.navHold;
          handoff?.kill();
          if (onRefresh) ScrollTrigger.removeEventListener('refresh', onRefresh);
          if (onRefreshInit) ScrollTrigger.removeEventListener('refreshInit', onRefreshInit);
          if (projects) gsap.set(projects, { clearProps: 'marginTop,transform,opacity' });
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="contents desktop:relative desktop:z-[8] desktop:flow-root desktop:pointer-events-none">
      <div ref={sceneRef} className="contents desktop:block desktop:pointer-events-auto desktop:origin-center desktop:will-change-transform">
        {children}
      </div>

      {/* Keep the photo layer above the site grain. */}
      <div
        id="gallery"
        aria-label="Photos"
        className="pointer-events-none absolute inset-0 z-[7] hidden w-full overflow-hidden desktop:motion-safe:block"
        style={{ perspective: '100svh' }}
      >
        {PHOTOS.map((p) => (
          <figure
            key={p.src}
            data-zoom-item
            data-layer={p.layer}
            className="absolute w-[calc(var(--w)*2.1vw)] max-w-[18.75rem] bg-white p-1.5 pb-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:w-[calc(var(--w)*1vw)] md:p-2 md:pb-7"
            style={
              {
                ...p.pos,
                zIndex: p.layer,
                rotate: `${p.rot}deg`,
                '--w': p.width,
              } as React.CSSProperties
            }
          >
            <Image
              src={p.src}
              alt={p.caption}
              width={p.w}
              height={p.h}
              sizes="(min-width: 768px) 300px, 40vw"
              className="block h-auto w-full"
            />
            <figcaption className="absolute bottom-1 left-2 right-2 truncate font-mono text-[0.5rem] text-neutral-500 md:bottom-2 md:text-[0.625rem]">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
