'use client';

/*
 * Matcha pours down the whole screen on the way to /projects.
 *
 * Any plain click on a link to /projects is caught here: the pour covers the
 * page, the route changes underneath, and because the projects page is the same
 * green, the liquid simply becomes its background.
 */

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

export const POURED = 'matcha-poured';

const DAY = ['#5f8a34', '#86ab4f', '#a5c46f'];
const NIGHT = ['#3f6a2a', '#2c4d20', '#1d3318'];
const POUR_MS = 1250;

type Drip = { x: number; delay: number; reach: number; w: number };
type Layer = { color: string; delay: number; drips: Drip[] };

const easeIn = (t: number) => t * t * (1.6 - 0.6 * t);

function makeLayers(colors: string[], width: number): Layer[] {
  const n = Math.max(6, Math.round(width / 135));
  return colors.map((color, l) => ({
    color,
    delay: l * 0.11,
    drips: Array.from({ length: n + 1 }, (_, i) => ({
      x: (i + (Math.random() - 0.5) * 0.4) / n,
      // the middle runs ahead, the way a real pour does
      delay: Math.abs(i / n - 0.5) * 0.24 + Math.random() * 0.12,
      reach: 0.14 + Math.random() * 0.26,
      w: 0.24 + Math.random() * 0.12,
    })),
  }));
}

/** One sheet of liquid: a straight body with rounded drips hanging off its edge. */
function drawLayer(ctx: CanvasRenderingContext2D, layer: Layer, t: number, w: number, h: number, shine: boolean) {
  const gap = w / (layer.drips.length - 1);
  const edge = layer.drips.map((d) => {
    const p = Math.max(0, (t - layer.delay - d.delay) / 0.62);
    const y = easeIn(p) * h * 1.35 - 20;
    return { x: d.x * w, y, tip: y + Math.min(1, p * 2.2) * d.reach * h, r: gap * d.w };
  });
  ctx.fillStyle = layer.color;
  ctx.beginPath();
  ctx.moveTo(-60, -40);
  ctx.lineTo(-60, edge[0].y);
  edge.forEach((d, i) => {
    const left = d.x - d.r;
    const right = d.x + d.r;
    const next = edge[i + 1];
    ctx.lineTo(left, Math.max(d.y, -30));
    ctx.lineTo(left, d.tip - d.r);
    ctx.arc(d.x, d.tip - d.r, d.r, Math.PI, 0, true);
    ctx.lineTo(right, d.y);
    if (next) {
      // the web of liquid between two drips
      const nl = next.x - next.r;
      const top = Math.min(d.y, next.y) - gap * 0.25;
      ctx.bezierCurveTo(right, top, nl, top, nl, Math.max(next.y, -30));
    }
  });
  ctx.lineTo(w + 60, edge[edge.length - 1].y);
  ctx.lineTo(w + 60, -40);
  ctx.closePath();
  ctx.fill();
  if (!shine) return;
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineCap = 'round';
  edge.forEach((d, i) => {
    if (i % 2 || d.tip < 60) return;
    ctx.lineWidth = d.r * 0.2;
    ctx.beginPath();
    ctx.moveTo(d.x - d.r * 0.5, d.tip - d.r * 1.1 - h * 0.09);
    ctx.lineTo(d.x - d.r * 0.5, d.tip - d.r * 1.1);
    ctx.stroke();
  });
}

export default function MatchaPour() {
  const router = useRouter();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathRef = useRef(pathname);
  const covering = useRef(false);

  // The new page is in: give it a beat to paint, then let the liquid go.
  useEffect(() => {
    pathRef.current = pathname;
    const canvas = canvasRef.current;
    if (!covering.current || !canvas) return;
    const id = window.setTimeout(() => clear(canvas, covering), 240);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    let bail = 0;

    const pour = (href: string) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return router.push(href);
      covering.current = true;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.transition = 'none';
      canvas.style.opacity = '1';
      canvas.style.visibility = 'visible';
      const colors = document.documentElement.hasAttribute('data-night') ? NIGHT : DAY;
      const layers = makeLayers(colors, w);
      const start = performance.now();

      const done = () => {
        ctx.fillStyle = colors[2];
        ctx.fillRect(0, 0, w, h);
        bail = window.setTimeout(() => clear(canvas, covering), 5000);
        if (pathRef.current === '/projects') {
          window.scrollTo({ top: 0, behavior: 'instant' });
          window.dispatchEvent(new Event(POURED));
          window.setTimeout(() => clear(canvas, covering), 80);
        } else {
          router.push(href);
        }
      };
      const frame = (now: number) => {
        const t = (now - start) / POUR_MS;
        if (t >= 1.12) return done();
        ctx.clearRect(0, 0, w, h);
        layers.forEach((layer, i) => drawLayer(ctx, layer, t, w, h, i === 2));
        raf = requestAnimationFrame(frame);
      };
      window.clearTimeout(bail);
      raf = requestAnimationFrame(frame);
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="/projects"]');
      if (!link || link.getAttribute('target') === '_blank') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      e.stopPropagation();
      if (!covering.current) pour(link.getAttribute('href')!);
    };
    // window capture runs before next/link sees the click
    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      cancelAnimationFrame(raf);
      window.clearTimeout(bail);
    };
  }, [router]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-matcha-pour
      className="pointer-events-none fixed inset-0 z-[80] h-full w-full"
      style={{ visibility: 'hidden' }}
    />
  );
}

function clear(canvas: HTMLCanvasElement, covering: { current: boolean }) {
  covering.current = false;
  canvas.style.transition = 'opacity 0.25s, visibility 0s 0.25s';
  canvas.style.opacity = '0';
  canvas.style.visibility = 'hidden';
}
