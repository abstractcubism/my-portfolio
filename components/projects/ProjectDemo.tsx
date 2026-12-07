'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_COUNT = 60;
const frameSrc = (i: number) => `/projects/reroot-frames/f${String(i + 1).padStart(3, '0')}.webp`;

const STEPS = [
  { kicker: 'featured · reroot', title: 'roommates make or break a year.', body: '47.9% of students report roommate conflict. Good roommates matter as much as rent and location.' },
  { kicker: 'the idea', title: 'match your way.', body: 'Browse and match with roommates, housing, or both, with flexible filters across lifestyle traits, budget and campus.' },
  { kicker: 'under the hood', title: 'adaptive AI matching.', body: 'React + TypeScript front end, Flask API, OpenAI-powered match suggestions, all shipped in Docker.' },
  { kicker: 'the result', title: 'top 5 at techstart 2026.', body: 'Built solo inside a 4-person team in March and judged by industry professionals.' },
];

/** Featured project: laptop pinned center; scrolling scrubs the reroot demo while the story steps through. */
export default function ProjectDemo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);
  const [step, setStep] = useState(0);

  // Preload the frame sequence.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_LAYOUT_QUERY);
    const loadFrames = () => {
      if (!desktop.matches || images.current.length) return;
      images.current = Array.from({ length: FRAME_COUNT }, (_, i) => {
        const img = new window.Image();
        if (i === 0) img.onload = () => draw(0);
        img.src = frameSrc(i);
        return img;
      });
    };
    loadFrames();
    desktop.addEventListener('change', loadFrames);
    return () => desktop.removeEventListener('change', loadFrames);
  }, []);

  function draw(i: number) {
    const canvas = canvasRef.current;
    const img = images.current[i];
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (canvas.width !== img.naturalWidth) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }
    ctx.drawImage(img, 0, 0);
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        const state = { frame: 0 };
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => setStep(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))),
          },
        });
        tl.fromTo('[data-laptop]', { rotateX: 28, scale: 0.86, y: 40 }, { rotateX: 0, scale: 1, y: 0, duration: 0.15, ease: 'power2.out' }, 0);
        tl.to(state, { frame: FRAME_COUNT - 1, duration: 1, ease: 'none', snap: 'frame', onUpdate: () => draw(state.frame) }, 0);
        tl.to('[data-progress]', { scaleX: 1, duration: 1, ease: 'none' }, 0);
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative flex h-screen items-center overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-[1fr_1.6fr]">
        {/* story steps */}
        <div className="relative h-56">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className="absolute inset-0 transition-all duration-500"
              style={{ opacity: step === i ? 1 : 0, transform: `translateY(${step === i ? 0 : step > i ? -24 : 24}px)` }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">{s.kicker}</p>
              <h3 className="mt-3 leading-[1.05]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
                {s.title}
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-[var(--muted-foreground)]">{s.body}</p>
            </div>
          ))}
          <div className="absolute -bottom-10 left-0 flex gap-2">
            {STEPS.map((s, i) => (
              <span key={s.title} className={`h-1.5 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-[var(--color-accent)]' : 'w-1.5 bg-[var(--border)]'}`} />
            ))}
          </div>
        </div>

        {/* laptop */}
        <div style={{ perspective: '1400px' }}>
          <div data-laptop className="origin-bottom">
            <div className="rounded-t-2xl border border-neutral-800 bg-neutral-900 p-2.5 pb-3 shadow-2xl">
              <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-white">
                <canvas ref={canvasRef} className="h-full w-full object-cover object-top" aria-label="reroot demo" />
                <span data-progress className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[var(--color-accent)]" />
              </div>
            </div>
            <div className="mx-auto h-3.5 w-[112%] -translate-x-[5.4%] rounded-b-xl bg-gradient-to-b from-neutral-300 to-neutral-400 shadow-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
