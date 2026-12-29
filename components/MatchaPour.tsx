'use client';

/*
 * Matcha pours down the whole screen on the way to /projects.
 *
 * Any plain click on a link to /projects is caught here: the pour covers the
 * page, the route changes underneath, and because the projects page is the same
 * green, the liquid simply becomes its background.
 *
 * The sheets of liquid are drawn once, ahead of time, and only ever moved with
 * transforms. That keeps the pour on the compositor, so it stays smooth while
 * the main thread is busy swapping pages.
 */

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import s from './MatchaPour.module.css';

export const POURED = 'matcha-poured';

const FALL_MS = 560;
// three greens, each a beat behind the last; "runners" are the quick drips out in front
const SHEETS = [
  { tone: s.dark, delay: 0, runners: true },
  { tone: s.dark, delay: 0 },
  { tone: s.mid, delay: 80 },
  { tone: s.light, delay: 160 },
];
const LAST_MS = FALL_MS + 160;

/** A full-screen sheet with rounded drips along its bottom edge. */
function sheetPath(w: number, h: number) {
  const n = Math.max(5, Math.round(w / 150));
  const gap = w / n;
  let d = `M-40 0V${h}`;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 + (Math.random() - 0.5) * 0.3) * gap;
    const r = gap * (0.2 + Math.random() * 0.1);
    // the middle runs ahead, the way a real pour does
    const middle = 1 - Math.abs((i + 0.5) / n - 0.5) * 1.4;
    const tip = h * (1.06 + middle * 0.14 + Math.random() * 0.14);
    d += `C${x - r - gap * 0.12} ${h},${x - r} ${h},${x - r} ${h + r}V${tip}A${r} ${r} 0 0 0 ${x + r} ${tip}V${h + r}C${x + r} ${h},${x + r + gap * 0.12} ${h},${(i + 1) * gap} ${h}`;
  }
  return `${d}H${w + 40}V0Z`;
}

/** A few long, thin drips that fall faster than the sheet behind them. */
function runnersPath(w: number, h: number) {
  const n = Math.max(2, Math.round(w / 380));
  return Array.from({ length: n }, (_, i) => {
    const x = ((i + 0.2 + Math.random() * 0.6) / n) * w;
    const r = 11 + Math.random() * 15;
    const tip = h * (1.1 + Math.random() * 0.32);
    return `M${x - r} 0V${tip}A${r} ${r} 0 0 0 ${x + r} ${tip}V0Z`;
  }).join('');
}

export default function MatchaPour() {
  const router = useRouter();
  const pathname = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const pathRef = useRef(pathname);
  const covering = useRef(false);
  const landed = useRef<Promise<unknown>>(Promise.resolve());

  const clear = () => {
    covering.current = false;
    box.current?.removeAttribute('data-on');
    box.current?.removeAttribute('data-ready');
    // back above the screen once the fade is over
    window.setTimeout(() => {
      if (!covering.current) box.current?.querySelectorAll('svg').forEach((svg) => svg.getAnimations().forEach((a) => a.cancel()));
    }, 240);
  };

  // The new page is in: once the last sheet has landed, let the liquid go.
  useEffect(() => {
    pathRef.current = pathname;
    if (!covering.current) return;
    let live = true;
    landed.current.then(() => requestAnimationFrame(() => live && clear()));
    return () => {
      live = false;
    };
  }, [pathname]);

  useEffect(() => {
    let bail = 0;
    let resize = 0;
    const svgs = [...box.current!.querySelectorAll('svg')];

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      svgs.forEach((svg, i) => {
        svg.setAttribute('viewBox', `0 0 ${w} ${h * 1.5}`);
        svg.firstElementChild!.setAttribute('d', SHEETS[i].runners ? runnersPath(w, h) : sheetPath(w, h));
      });
    };
    const onResize = () => {
      window.clearTimeout(resize);
      resize = window.setTimeout(draw, 200);
    };

    const pour = (href: string) => {
      covering.current = true;
      router.prefetch(href);
      box.current!.setAttribute('data-on', '');
      const falls = svgs.map((svg, i) =>
        svg.animate([{ transform: 'translate3d(0,-100%,0)' }, { transform: 'translate3d(0,0,0)' }], {
          duration: FALL_MS,
          delay: SHEETS[i].delay,
          easing: SHEETS[i].runners ? 'cubic-bezier(.3,.1,.6,.9)' : 'cubic-bezier(.5,.05,.7,.75)',
          fill: 'both',
        })
      );
      const timeout = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
      landed.current = Promise.race([Promise.allSettled(falls.map((f) => f.finished)), timeout(LAST_MS + 600)]);

      // the first sheet already hides the page, so swap it then instead of waiting for all three
      Promise.race([falls[1].finished, timeout(FALL_MS + 600)]).then(() => {
        if (pathRef.current !== '/projects') return router.push(href);
        const target = href.includes('#') && document.getElementById(href.split('#')[1]);
        if (target) target.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
        landed.current.then(() => {
          if (!target) window.dispatchEvent(new Event(POURED));
          clear();
        });
      });
      window.clearTimeout(bail);
      bail = window.setTimeout(clear, 6000);
    };

    // hovering a projects link gets the sheets painted before the click needs them
    const onOver = (e: PointerEvent) => {
      if (covering.current || svgs[0].getAnimations().length) return;
      if ((e.target as Element | null)?.closest?.('a[href^="/projects"]')) box.current!.setAttribute('data-ready', '');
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

    draw();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointerover', onOver, { passive: true });
    // window capture runs before next/link sees the click
    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('click', onClick, true);
      window.clearTimeout(bail);
      window.clearTimeout(resize);
    };
  }, [router]);

  return (
    <div ref={box} aria-hidden="true" data-matcha-pour className={s.pour}>
      {SHEETS.map((sheet, i) => (
        <svg key={i} className={sheet.tone} preserveAspectRatio="none">
          <path />
        </svg>
      ))}
    </div>
  );
}
