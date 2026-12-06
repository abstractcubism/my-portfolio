'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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

// Same photos as the About page polaroids + concert gallery.
const PHOTOS: GalleryPhoto[] = [
  { src: '/me.jpg', caption: 'leah :)', w: 3648, h: 2432, layer: 3, pos: { left: '15vw', top: '21%' }, width: 11.5, rot: -4 },
  { src: '/concertPhotos/twice.JPEG', caption: 'twice', w: 2160, h: 3840, layer: 2, pos: { left: '29%', top: '15%' }, width: 9.2, rot: 5 },
  { src: '/microsoftAI.jpg', caption: 'microsoft ai conference 2026', w: 2048, h: 1536, layer: 1, pos: { left: '36%', top: '3%' }, width: 11.5, rot: -2 },
  { src: '/concertPhotos/tame.JPEG', caption: 'tame impala', w: 3840, h: 2160, layer: 2, pos: { right: '30%', top: '11%' }, width: 7.6, rot: 6 },
  { src: '/bloomberg.jpg', caption: 'bloomberg: women in data 2025', w: 2000, h: 1333, layer: 3, pos: { right: '7%', top: '28%' }, width: 13.2, rot: 4 },
  { src: '/concertPhotos/pink.JPEG', caption: 'pinkpantheress', w: 2160, h: 3840, layer: 1, pos: { right: '3.5%', bottom: '32%' }, width: 4.7, rot: -6 },
  { src: '/rerootPresentation.JPEG', caption: 'techstart competition 2026', w: 1450, h: 1260, layer: 3, pos: { left: '16%', bottom: '13.5%' }, width: 10.5, rot: -7 },
  { src: '/concertPhotos/jane.JPEG', caption: 'baby jane', w: 2160, h: 3840, layer: 2, pos: { left: '29%', bottom: '24%' }, width: 5.9, rot: 8 },
  { src: '/startup2025CloseUp.jpg', caption: 'startup grind 2025', w: 3600, h: 2400, layer: 1, pos: { left: '7.5%', bottom: '46%' }, width: 5.2, rot: 3 },
  { src: '/microsoftRSVP.jpg', caption: 'microsoft 2024', w: 4032, h: 3024, layer: 3, pos: { right: '15%', bottom: '5.5%' }, width: 15, rot: -3 },
  { src: '/concertPhotos/tyler.JPEG', caption: 'tyler, the creator', w: 2160, h: 3840, layer: 2, pos: { right: '38%', bottom: '10.5%' }, width: 8.3, rot: 5 },
  { src: '/concertPhotos/ian.JPEG', caption: 'dpr ian', w: 2160, h: 3840, layer: 1, pos: { right: '4%', top: '5%' }, width: 6.1, rot: -5 },
];

// How far back each layer starts. Front layer starts closest.
const START_Z: Record<GalleryPhoto['layer'], number> = { 3: -700, 2: -1300, 1: -1900 };
const START_OPACITY: Record<GalleryPhoto['layer'], number> = { 3: 0.6, 2: 0.4, 1: 0.2 };

export default function HeroGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop / tablet: pinned, scroll-scrubbed fly-through.
      mm.add('(min-width: 640px) and (prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-zoom-item]');
        const heading = stageRef.current?.querySelector<HTMLElement>('[data-zoom-heading]');

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=220%',
            scrub: 1,
            pin: stageRef.current,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        items.forEach((item) => {
          const layer = Number(item.dataset.layer) as GalleryPhoto['layer'];
          const startZ = START_Z[layer];
          // Every photo travels the same distance, so the front layer
          // flies past the viewer first and the back layer last.
          const endZ = startZ + 2300;

          gsap.set(item, { z: startZ, opacity: START_OPACITY[layer] });
          tl.to(item, { z: endZ, duration: 1 }, 0);
          tl.to(item, { opacity: 1, duration: 0.35 }, 0);
          // Fade out just before the photo would pass through the camera.
          tl.to(item, { opacity: 0, duration: 0.2, ease: 'power1.in' }, 0.8 - (3 - layer) * 0.06);
        });

        if (heading) {
          gsap.set(heading, { z: -2000, opacity: 0.1 });
          tl.to(heading, { z: 0, opacity: 1, duration: 1, ease: 'power2.out' }, 0);
        }
      });

      // Phones: no pin (the page uses scroll-snap there). The photos drift
      // toward the viewer on a loop, and the loop pauses while off screen.
      mm.add('(max-width: 639px) and (prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-zoom-item]');
        const loops = items.map((item, i) => {
          const layer = Number(item.dataset.layer) as GalleryPhoto['layer'];
          const startZ = START_Z[layer];
          const loop = gsap.timeline({ repeat: -1, paused: true });
          loop
            .fromTo(item, { z: startZ - 600 }, { z: startZ + 1500, duration: 10, ease: 'none' }, 0)
            .fromTo(item, { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power1.out' }, 0)
            .to(item, { opacity: 0, duration: 1.5, ease: 'power1.in' }, 8.5);
          loop.progress(i / items.length);
          return loop;
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => loops.forEach((l) => (isActive ? l.play() : l.pause())),
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-label="Photos: out and about"
      className="snap-section relative z-[5] bg-[var(--background)] text-[var(--foreground)]"
    >
      <div
        ref={stageRef}
        className="relative h-[calc(100svh-3.5rem)] w-full overflow-hidden sm:h-[100svh]"
        style={{ perspective: '100svh' }}
      >
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center sm:z-0 [&_a]:pointer-events-auto">
        <div
          data-zoom-heading
          className="flex flex-col items-center whitespace-nowrap text-center"
        >
          <span className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted-foreground)] sm:text-[11px] sm:tracking-[0.25em]">
            conferences · competitions · concerts
          </span>
          <h2
            className="leading-none text-[var(--foreground)]"
            style={{
              textShadow: '0 0 24px var(--background), 0 0 8px var(--background)',
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(3.25rem, 7vw, 6.5rem)',
            }}
          >
            out &amp; about
          </h2>
          <Link
            href="/about"
            className="mt-4 font-mono text-xs text-[var(--muted-foreground)] transition-colors duration-200 hover:text-[var(--color-accent)]"
          >
            more about me →
          </Link>
        </div>
        </div>

        {PHOTOS.map((p) => (
          <figure
            key={p.src}
            data-zoom-item
            data-layer={p.layer}
            className="pointer-events-none absolute w-[calc(var(--w)*2.1vw)] max-w-[300px] bg-white p-1.5 pb-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:w-[calc(var(--w)*1vw)] md:p-2 md:pb-7"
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
            <figcaption className="absolute bottom-1 left-2 right-2 truncate font-mono text-[8px] text-neutral-500 md:bottom-2 md:text-[10px]">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
