'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const SIZE = 400;

export default function GrainOverlay() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  const hiddenRoutes = new Set(['/about', '/resume']);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = SIZE;
    canvas.height = SIZE;

    const buf = new Uint8ClampedArray(SIZE * SIZE * 4);
    let raf: number;
    let last = 0;

    const paint = () => {
      for (let i = 0; i < buf.length; i += 4) {
        const v = (Math.random() * 256) | 0;
        buf[i] = buf[i + 1] = buf[i + 2] = v;
        buf[i + 3] = 55;
      }
      ctx.putImageData(new ImageData(buf, SIZE, SIZE), 0, 0);
    };

    // Reduced motion: keep the texture, drop the flicker
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint();
      return;
    }

    // hold the grain still while the page is scrolling: repainting a full-screen
    // blended canvas on top of moving layers is what made scroll animations stutter
    let scrollingUntil = 0;
    const onScroll = () => { scrollingUntil = performance.now() + 250; };
    window.addEventListener('scroll', onScroll, { passive: true });

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 66 || now < scrollingUntil) return; // ~15 fps, paused mid-scroll
      last = now;
      paint();
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 6,
        // normal blending: 'overlay' forced a full-screen re-blend on every scroll frame
        opacity: 0.1,
        display: hiddenRoutes.has(pathname) ? 'none' : 'block',
      }}
    />
  );
}
