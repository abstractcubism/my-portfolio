'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useEffect, useRef, useState } from 'react';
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
 *
 * MOCK: transition sets, picked with ?tx=0..4 (or per hand-off with ?h=, ?e=, ?p=).
 *  set   hero → experience        experience → out & about     projects → skills
 *  0     zoom into ticket         sideways pan                  board shrinks into chalkboard   (current)
 *  1     kitchen doors swing      corkboard flips over          wall swings open like a cupboard
 *  2     hero tears in half       corkboard rolls up            pantry sheet slides in
 *  3     "order up" stamp         café shutter down + up        board spins on its chains
 *  4     hero tips over           pins pop, corkboard drops     one hook snaps, board falls
 * The menu board always drops in on its hooks (Leah's favourite).
 * Phones only get the hero (children). Reduced motion: the sections just stack.
 */

type V = 0 | 1 | 2 | 3 | 4;
const SETS: { id: V; name: string }[] = [
  { id: 0, name: 'current' },
  { id: 1, name: 'swing & flip' },
  { id: 2, name: 'paper' },
  { id: 3, name: 'stamp & shutter' },
  { id: 4, name: 'gravity' },
];

function readVariant(key: string, fallback: V): V {
  if (typeof window === 'undefined') return fallback;
  const q = new URLSearchParams(window.location.search);
  const raw = q.get(key) ?? q.get('tx');
  const n = Number(raw);
  return raw !== null && n >= 0 && n <= 4 ? (n as V) : fallback;
}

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

/** rubber stamp for set 3 */
function Stamp() {
  return (
    <div data-stamp aria-hidden className="pointer-events-none absolute left-0 top-0 z-[30] hidden w-[16rem] -translate-x-1/2 desktop:block" style={{ visibility: 'hidden' }}>
      <div data-stamp-handle>
        <div className="mx-auto h-[6rem] w-[6rem] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%,#b98a5e,#7a5233 70%,#5a3b22)' }} />
        <div className="mx-auto h-[5rem] w-[2.6rem]" style={{ background: 'linear-gradient(90deg,#5a3b22,#8b6040 45%,#5a3b22)' }} />
        <div className="h-[2.4rem] rounded-t-md" style={{ background: 'linear-gradient(90deg,#4a3020,#9c6c45 40%,#4a3020)' }} />
        <div className="h-[0.9rem] bg-[#7a1f1f]" />
      </div>
      <div data-stamp-ink className="mt-[1rem] flex h-[16rem] w-[16rem] items-center justify-center rounded-full border-[0.7rem] border-[#c0392b] text-center text-[#c0392b]" style={{ visibility: 'hidden', transform: 'rotate(-12deg)' }}>
        <div className="rounded-full border-[0.25rem] border-[#c0392b] px-6 py-10" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '3rem', lineHeight: 0.9 }}>
          order
          <br />
          up!
        </div>
      </div>
    </div>
  );
}

/** rolling café shutter for set 3 */
function Shutter() {
  return (
    <div
      data-shutter
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[6] hidden desktop:block"
      style={{
        visibility: 'hidden',
        background: 'repeating-linear-gradient(180deg,#b9bcbf 0 1.6rem,#8e9296 1.6rem 1.75rem,#d4d6d8 1.75rem 1.9rem,#a3a6aa 1.9rem 2.6rem)',
        boxShadow: '0 1.2rem 2rem rgba(0,0,0,0.35)',
      }}
    >
      <div className="absolute inset-x-0 bottom-0 h-[1.4rem] bg-[#55585b]" />
      <div className="absolute bottom-[0.25rem] left-1/2 h-[0.9rem] w-[8rem] -translate-x-1/2 rounded-full bg-[#2e3033]" />
      <div data-shutter-sign className="absolute left-1/2 top-[38%] -translate-x-1/2" style={{ transformOrigin: '50% -4rem' }}>
        <svg className="absolute -top-[4rem] left-1/2 -translate-x-1/2" width="120" height="70" viewBox="0 0 120 70">
          <path d="M60 4 L14 66 M60 4 L106 66" stroke="#3a3a3a" strokeWidth="2.5" fill="none" />
          <circle cx="60" cy="5" r="5" fill="#555" />
        </svg>
        <div className="rotate-[-2deg] rounded-md border-[0.5rem] border-[#6b4f3a] bg-[#1f2d24] px-10 py-5 text-center text-[#f3efe2] shadow-xl">
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.35em] text-[#b7d9a8]">sorry, we&apos;re</p>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '3rem', lineHeight: 1 }}>out &amp; about</p>
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.35em] text-[#b7d9a8]">back in 5</p>
        </div>
      </div>
    </div>
  );
}

/** mock-only picker so Leah can flip between sets on the preview */
function SetPicker() {
  const [cur, setCur] = useState<string | null>(null);
  useEffect(() => setCur(new URLSearchParams(window.location.search).get('tx')), []);
  return (
    <div className="fixed bottom-4 right-4 z-[100] hidden rounded-xl bg-[#fbfaf3]/95 p-2 font-mono text-[0.7rem] text-[#2b2a26] shadow-lg ring-1 ring-black/10 desktop:block">
      <p className="px-1 pb-1 uppercase tracking-[0.2em] text-[#6b4f3a]">transition mock</p>
      <div className="flex gap-1">
        {SETS.map((s) => (
          <a
            key={s.id}
            href={`?tx=${s.id}`}
            className={`rounded-md px-2 py-1 ${String(s.id) === (cur ?? '0') ? 'bg-[#3f6b37] text-white' : 'hover:bg-black/5'}`}
          >
            {s.id} {s.name}
          </a>
        ))}
      </div>
    </div>
  );
}

const LAYER = 'desktop:absolute desktop:inset-0 desktop:h-screen desktop:w-screen desktop:overflow-hidden desktop:motion-reduce:relative';

export default function LandingWall({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const expRef = useRef<HTMLDivElement>(null);
  const outRef = useRef<HTMLDivElement>(null);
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
        const exp = expRef.current;
        const out = outRef.current;
        const rail = railTrack.current;
        const proj = projRef.current;
        const projWall = projWallRef.current;
        const pantry = pantryRef.current;
        if (!root || !hero || !exp || !out || !rail || !proj || !projWall || !pantry) return;
        const board = proj.querySelector<HTMLElement>('[data-board]');
        const heroTicket = hero.querySelector<HTMLElement>('[data-hero-zoom]');
        const chalk = pantry.querySelector<HTMLElement>('nav[aria-label="pick a role"]');
        const stamp = root.querySelector<HTMLElement>('[data-stamp]');
        const stampHandle = root.querySelector<HTMLElement>('[data-stamp-handle]');
        const stampInk = root.querySelector<HTMLElement>('[data-stamp-ink]');
        const shutter = root.querySelector<HTMLElement>('[data-shutter]');
        const shutterSign = root.querySelector<HTMLElement>('[data-shutter-sign]');
        if (!board) return;

        const H = readVariant('h', 0);
        const E = readVariant('e', 0);
        const P = readVariant('p', 0);

        const vw = () => window.innerWidth;
        const vh = () => window.innerHeight;
        const railPan = () => Math.max(0, rail.scrollWidth - vw());
        const postW = () => Math.max(0, out.scrollWidth - vw());

        // measured before anything moves
        const hr = (heroTicket ?? hero).getBoundingClientRect();
        const heroOrigin = `${hr.left + hr.width / 2}px ${hr.top + hr.height / 2}px`;
        const heroZoom = Math.min(2.4, (vw() / Math.max(hr.width, 1)) * 1.1);
        const br = board.getBoundingClientRect();
        const cr = chalk?.getBoundingClientRect();
        const shrink = cr ? cr.width / br.width : 0.3;
        const toChalk = cr ? { x: cr.left - br.left, y: cr.top - br.top } : { x: -br.left, y: 0 };
        const chalkOrigin = cr ? `${cr.left + cr.width / 2}px ${cr.top + cr.height / 2}px` : '50% 50%';

        // hero copies for the doors / tear (decorative, never interactive)
        const pieces: HTMLElement[] = [];
        const makePiece = (clip: string) => {
          const wrap = document.createElement('div');
          wrap.setAttribute('aria-hidden', 'true');
          wrap.inert = true;
          wrap.style.cssText = `position:absolute;inset:0;z-index:5;overflow:hidden;pointer-events:none;visibility:hidden;clip-path:${clip}`;
          const inner = hero.cloneNode(true) as HTMLElement;
          inner.removeAttribute('id');
          inner.style.cssText = 'position:absolute;inset:0;width:100vw;height:100vh;overflow:hidden;';
          wrap.appendChild(inner);
          root.appendChild(wrap);
          pieces.push(wrap);
          return wrap;
        };

        // keep every moving layer on its own GPU layer so the browser never re-rasterizes mid-scroll
        gsap.set([hero, exp, out, board, pantry, projWall, proj], { willChange: 'transform, opacity', force3D: true });
        gsap.set([exp, out, projWall, pantry], { autoAlpha: 0 });
        gsap.set(board, { autoAlpha: 0, y: -vh() * 1.1, rotation: -7, transformOrigin: '50% 0%' });
        if (E === 0) gsap.set(out, { x: () => vw() });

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

        tl.to({}, { duration: 0.3 }).addLabel('H');

        // ───────── 1. hero → experience ─────────
        if (H === 0) {
          tl.to(hero, { scale: heroZoom, transformOrigin: heroOrigin, duration: 0.8, ease: 'power2.in' }, 'H')
            .fromTo(exp, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 'H+=0.4')
            .set(hero, { autoAlpha: 0 });
        } else if (H === 1) {
          // kitchen double doors: the hero splits down the middle and swings open
          const L = makePiece('inset(0 50% 0 0)');
          const R = makePiece('inset(0 0 0 50%)');
          tl.set(exp, { autoAlpha: 1, scale: 0.94 }, 'H')
            .set([L, R], { autoAlpha: 1 }, 'H')
            .set(hero, { autoAlpha: 0 }, 'H')
            .set(L, { transformOrigin: '0% 50%', transformPerspective: 1800 }, 'H')
            .set(R, { transformOrigin: '100% 50%', transformPerspective: 1800 }, 'H')
            // a little nudge, then they fly open and flap
            .to(L, { rotationY: -14, duration: 0.12, ease: 'power1.out' }, 'H')
            .to(R, { rotationY: 14, duration: 0.12, ease: 'power1.out' }, 'H')
            .to(L, { rotationY: -112, duration: 0.4, ease: 'power2.out' }, 'H+=0.14')
            .to(R, { rotationY: 112, duration: 0.4, ease: 'power2.out' }, 'H+=0.14')
            .to(exp, { scale: 1, duration: 0.5, ease: 'power2.out' }, 'H+=0.14')
            .to(L, { rotationY: -84, duration: 0.14, ease: 'sine.inOut' })
            .to(R, { rotationY: 84, duration: 0.14, ease: 'sine.inOut' }, '<')
            .to(L, { rotationY: -100, duration: 0.12, ease: 'sine.inOut' })
            .to(R, { rotationY: 100, duration: 0.12, ease: 'sine.inOut' }, '<')
            .set([L, R], { autoAlpha: 0 });
        } else if (H === 2) {
          // paper tear: a jagged rip down the middle, both halves fall away
          const pts: [number, number][] = [];
          for (let y = 0; y <= 100; y += 4) pts.push([50 + (y % 8 === 0 ? 2.2 : -2.2) * (0.5 + ((y * 37) % 11) / 11), y]);
          const edge = pts.map(([x, y]) => `${x}% ${y}%`).join(',');
          const edgeRev = [...pts].reverse().map(([x, y]) => `${x}% ${y}%`).join(',');
          const L = makePiece(`polygon(0% 0%, ${edge}, 0% 100%)`);
          const R = makePiece(`polygon(100% 0%, 100% 100%, ${edgeRev})`);
          gsap.set([L, R], { filter: 'drop-shadow(0 0.6rem 1rem rgba(40,25,10,0.45))' });
          tl.set(exp, { autoAlpha: 1 }, 'H')
            .set([L, R], { autoAlpha: 1 }, 'H')
            .set(hero, { autoAlpha: 0 }, 'H')
            // pull apart from the top (the rip runs down)
            .to(L, { x: -vw() * 0.04, rotation: -3, transformOrigin: '50% 100%', duration: 0.22, ease: 'power1.out' }, 'H')
            .to(R, { x: vw() * 0.04, rotation: 3.5, transformOrigin: '50% 100%', duration: 0.22, ease: 'power1.out' }, 'H')
            // then they flop off screen
            .to(L, { x: -vw() * 0.35, y: vh() * 1.15, rotation: -24, duration: 0.55, ease: 'power2.in' }, 'H+=0.24')
            .to(R, { x: vw() * 0.3, y: vh() * 1.25, rotation: 30, duration: 0.6, ease: 'power2.in' }, 'H+=0.28')
            .set([L, R], { autoAlpha: 0 });
        } else if (H === 3 && stamp && stampHandle && stampInk) {
          // a big rubber stamp thumps "order up!" on the ticket, the ink ring opens onto the corkboard
          const cx = hr.left + hr.width / 2;
          const cy = hr.top + hr.height / 2;
          const handleH = stampHandle.offsetHeight + 16;
          const inkR = stampInk.offsetWidth / 2;
          gsap.set(stamp, { x: cx, y: cy - handleH - inkR - vh(), autoAlpha: 1 });
          tl.to(stamp, { y: cy - handleH - inkR, duration: 0.3, ease: 'power3.in' }, 'H')
            .set(stampInk, { autoAlpha: 1 })
            .to(hero, { x: 6, y: 4, duration: 0.03, yoyo: true, repeat: 3, ease: 'none' }, '<')
            .to(stampHandle, { y: 14, duration: 0.03, yoyo: true, repeat: 1 }, '<')
            .to(stampHandle, { y: -vh() * 1.1, duration: 0.3, ease: 'power2.in' }, '>+0.05')
            .set(exp, { autoAlpha: 1, clipPath: `circle(0px at ${cx}px ${cy}px)` }, '>-0.1')
            .set(exp, { zIndex: 25 }, '<')
            .fromTo(exp, { clipPath: `circle(${inkR * 0.55}px at ${cx}px ${cy}px)` }, { clipPath: `circle(${Math.hypot(vw(), vh()) * 1.05}px at ${cx}px ${cy}px)`, duration: 0.55, ease: 'power2.in' })
            .to(stampInk, { scale: 6, autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, '<')
            .set([hero, stamp], { autoAlpha: 0 })
            .set(exp, { clearProps: 'clipPath,zIndex' });
        } else {
          // cardboard standee: the hero wobbles, tips over backwards and slaps flat
          gsap.set(hero, { transformOrigin: '50% 100%', transformPerspective: 1400, zIndex: 5 });
          tl.set(exp, { autoAlpha: 1, scale: 0.97 }, 'H')
            .to(hero, { rotationX: -7, duration: 0.12, ease: 'sine.out' }, 'H')
            .to(hero, { rotationX: 4, duration: 0.1, ease: 'sine.inOut' })
            .to(hero, { rotationX: 90, duration: 0.42, ease: 'power3.in' })
            .to(exp, { scale: 1, duration: 0.42, ease: 'power3.in' }, '<')
            .to(exp, { y: -12, duration: 0.05, ease: 'power1.out' })
            .to(exp, { y: 0, duration: 0.08, ease: 'bounce.out' })
            .set(hero, { autoAlpha: 0 });
        }
        tl.to({}, { duration: 0.2 })
          // 2. tickets slide through the frame
          .to(rail, { x: () => -railPan(), duration: railPan() / vh() })
          .to({}, { duration: 0.3 })
          .addLabel('E');

        // ───────── 2. experience → out & about ─────────
        if (E === 0) {
          const d = (vw() + postW()) / vh();
          tl.set(out, { autoAlpha: 1 }, 'E')
            .to(exp, { x: () => -(vw() + postW()), duration: d, ease: 'power1.inOut' }, 'E')
            .fromTo(out, { x: () => vw() }, { x: () => -postW(), duration: d, ease: 'power1.inOut' }, 'E');
        } else if (E === 1) {
          // the corkboard flips over like a sign; out & about is on the back
          gsap.set(out, { x: -postW(), rotationY: -90, transformPerspective: 2200, transformOrigin: `${50 + (postW() / out.scrollWidth) * 50}% 50%` });
          gsap.set(exp, { transformPerspective: 2200, transformOrigin: '50% 50%' });
          tl.to(exp, { scale: 0.8, duration: 0.2, ease: 'power1.out' }, 'E')
            .to(exp, { rotationY: 90, duration: 0.3, ease: 'power1.in' })
            .set(exp, { autoAlpha: 0 })
            .set(out, { autoAlpha: 1, scale: 0.8 })
            .to(out, { rotationY: 12, duration: 0.3, ease: 'power1.out' })
            .to(out, { rotationY: -5, duration: 0.12, ease: 'sine.inOut' })
            .to(out, { rotationY: 0, scale: 1, duration: 0.2, ease: 'power1.inOut' });
        } else if (E === 2) {
          // the corkboard rolls up like a paper blind, out & about is underneath
          const roll = document.createElement('div');
          roll.setAttribute('aria-hidden', 'true');
          roll.style.cssText =
            'position:absolute;left:0;right:0;height:3.4rem;z-index:6;visibility:hidden;pointer-events:none;border-radius:1.7rem;background:linear-gradient(180deg,#8a6a4c,#d8c3a5 30%,#f4ead8 45%,#b89a78 75%,#6b4f3a);box-shadow:0 0.8rem 1.4rem rgba(40,25,10,0.45)';
          root.appendChild(roll);
          pieces.push(roll);
          gsap.set(out, { x: -postW() });
          gsap.set(roll, { top: vh() - 28 });
          tl.set(out, { autoAlpha: 1 }, 'E')
            .set(exp, { zIndex: 4 }, 'E')
            .set(roll, { autoAlpha: 1 }, 'E')
            .fromTo(exp, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'power2.in' }, 'E')
            .to(roll, { top: -60, scaleY: 1.35, duration: 0.7, ease: 'power2.in' }, 'E')
            .set([exp, roll], { autoAlpha: 0 });
        } else if (E === 3 && shutter && shutterSign) {
          // the café shutter rattles down, the sign swings, it rolls back up on the next board
          gsap.set(shutter, { y: -vh() });
          gsap.set(out, { x: -postW() });
          tl.set(shutter, { autoAlpha: 1 }, 'E')
            .to(shutter, { y: 0, duration: 0.4, ease: 'bounce.out' }, 'E')
            .fromTo(shutterSign, { rotation: 14 }, { rotation: -8, duration: 0.15, ease: 'sine.inOut' }, 'E+=0.3')
            .to(shutterSign, { rotation: 4, duration: 0.12, ease: 'sine.inOut' })
            .to(shutterSign, { rotation: 0, duration: 0.1, ease: 'sine.out' })
            .set(exp, { autoAlpha: 0 })
            .set(out, { autoAlpha: 1 })
            .to({}, { duration: 0.1 })
            .to(shutter, { y: -vh() * 1.05, duration: 0.45, ease: 'power2.in' })
            .set(shutter, { autoAlpha: 0 });
        } else {
          // two pins pop out, the corkboard swings off one corner and drops
          const pins = [0, 1].map((i) => {
            const pin = document.createElement('div');
            pin.setAttribute('aria-hidden', 'true');
            pin.style.cssText = `position:absolute;top:2.2rem;${i ? 'right' : 'left'}:3.2rem;width:1.6rem;height:1.6rem;border-radius:50%;z-index:7;visibility:hidden;pointer-events:none;background:radial-gradient(circle at 35% 30%,#fff 0 .15rem,${i ? '#d9534f' : '#4f8a3c'} .4rem,#5a1d1b 100%);box-shadow:.3rem .4rem .4rem rgba(40,20,10,.35)`;
            root.appendChild(pin);
            pieces.push(pin);
            return pin;
          });
          gsap.set(out, { x: -postW() });
          gsap.set(exp, { zIndex: 4, transformOrigin: '100% 0%' });
          tl.set(out, { autoAlpha: 1 }, 'E')
            .set(pins, { autoAlpha: 1 }, 'E')
            .to(pins[0], { x: -80, y: -140, rotation: -260, autoAlpha: 0, duration: 0.25, ease: 'power2.out' }, 'E+=0.05')
            .to(exp, { rotation: 9, duration: 0.25, ease: 'back.out(3)' }, 'E+=0.05')
            .to(exp, { rotation: 6, duration: 0.1, ease: 'sine.inOut' })
            .to(pins[1], { x: 90, y: -160, rotation: 300, autoAlpha: 0, duration: 0.25, ease: 'power2.out' })
            .to(exp, { y: vh() * 1.25, rotation: 16, duration: 0.45, ease: 'power2.in' }, '<')
            .set(exp, { autoAlpha: 0 });
        }
        tl.to({}, { duration: 0.35 })
          // 3. the menu board drops in, the wall behind it changes, it swings to a stop
          .addLabel('drop')
          .set(board, { autoAlpha: 1 }, 'drop')
          .to(board, { y: 0, rotation: 4, duration: 0.45, ease: 'power2.in' }, 'drop')
          .to(projWall, { autoAlpha: 1, duration: 0.35 }, 'drop+=0.15')
          .to(board, { rotation: -2.5, duration: 0.14, ease: 'sine.inOut' })
          .to(board, { rotation: 1.2, duration: 0.11, ease: 'sine.inOut' })
          .to(board, { rotation: 0, duration: 0.09, ease: 'sine.out' })
          .set([exp, out], { autoAlpha: 0 })
          .to({}, { duration: 0.35 })
          .addLabel('P');

        // ───────── 4. projects → skills ─────────
        if (P === 0) {
          tl.to(board, { x: toChalk.x, y: toChalk.y, scale: shrink, transformOrigin: '0% 0%', duration: 0.6, ease: 'power2.inOut' }, 'P')
            .fromTo(pantry, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.inOut', transformOrigin: chalkOrigin }, 'P')
            .to(projWall, { autoAlpha: 0, duration: 0.3 }, 'P+=0.2')
            .to(board, { autoAlpha: 0, duration: 0.15 }, 'P+=0.5');
        } else if (P === 1) {
          // the whole wall swings open like a cupboard door onto the pantry
          gsap.set(proj, { transformOrigin: '0% 50%', transformPerspective: 2000 });
          tl.set(pantry, { autoAlpha: 1, scale: 0.95 }, 'P')
            .to(proj, { rotationY: 8, duration: 0.12, ease: 'power1.out' }, 'P')
            .to(proj, { rotationY: 2, duration: 0.08, ease: 'sine.inOut' })
            .to(proj, { rotationY: 108, duration: 0.45, ease: 'power2.in' })
            .to(pantry, { scale: 1, duration: 0.45, ease: 'power2.in' }, '<')
            .to(proj, { rotationY: 96, duration: 0.12, ease: 'sine.out' })
            .set(proj, { autoAlpha: 0 });
        } else if (P === 2) {
          // the pantry comes in as a sheet of paper slid across the table, skids, settles
          gsap.set(pantry, { zIndex: 6, transformOrigin: '20% 100%', boxShadow: '0 1.5rem 3rem rgba(40,25,10,0.45)' });
          tl.set(pantry, { autoAlpha: 1, x: vw() * 0.9, y: vh() * 0.45, rotation: 14 }, 'P')
            .to(pantry, { x: -vw() * 0.015, y: 0, rotation: -2.2, duration: 0.55, ease: 'power3.out' }, 'P')
            .to(proj, { x: -vw() * 0.06, rotation: -1, duration: 0.55, ease: 'power3.out' }, 'P')
            .to(pantry, { x: 0, rotation: 0.6, duration: 0.12, ease: 'sine.inOut' })
            .to(pantry, { rotation: 0, boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.1, ease: 'sine.out' })
            .set(proj, { autoAlpha: 0 });
        } else if (P === 3) {
          // the board spins on its chains like an open/closed sign and lands as the pantry's chalkboard
          gsap.set(board, { transformPerspective: 1600 });
          tl.to(board, { rotationY: 540, duration: 0.7, ease: 'power2.inOut' }, 'P')
            .to(board, { x: toChalk.x, y: toChalk.y, scale: shrink, transformOrigin: '0% 0%', duration: 0.7, ease: 'power2.inOut' }, 'P')
            .fromTo(pantry, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 'P+=0.25')
            .to(projWall, { autoAlpha: 0, duration: 0.3 }, 'P+=0.25')
            .to(board, { rotationY: 720, duration: 0.25, ease: 'back.out(2)' })
            .to(board, { autoAlpha: 0, duration: 0.1 });
        } else {
          // one hook snaps: the board swings down off the other one, then drops and we follow it down
          const bw = br.width;
          tl.set(board, { transformOrigin: '100% 0%' }, 'P')
            .to(board, { rotation: 3, duration: 0.06, ease: 'power1.out' }, 'P')
            .to(board, { rotation: -72, duration: 0.3, ease: 'power2.in' })
            .to(board, { rotation: -52, duration: 0.12, ease: 'sine.out' })
            .to(board, { rotation: -66, duration: 0.1, ease: 'sine.inOut' })
            .to(board, { rotation: -60, duration: 0.08, ease: 'sine.inOut' })
            .addLabel('snap')
            .to(board, { y: vh() * 1.6, x: bw * 0.05, rotation: -84, duration: 0.45, ease: 'power2.in' }, 'snap')
            .set(pantry, { autoAlpha: 1, y: vh() }, 'snap+=0.15')
            .to(projWall, { y: -vh(), duration: 0.5, ease: 'power2.inOut' }, 'snap+=0.15')
            .to(pantry, { y: 0, duration: 0.5, ease: 'power2.inOut' }, 'snap+=0.15')
            .to(pantry, { y: -10, duration: 0.05 })
            .to(pantry, { y: 0, duration: 0.08, ease: 'bounce.out' })
            .set(board, { autoAlpha: 0 });
        }
        tl.to({}, { duration: 0.3 });
        (window as unknown as { __landingTl?: gsap.core.Timeline }).__landingTl = tl; // mock: lets screenshots seek by label

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          pieces.forEach((p) => p.remove());
          gsap.set([hero, exp, out, rail, proj, projWall, pantry, board, stamp, stampHandle, stampInk, shutter, shutterSign].filter(Boolean), { clearProps: 'all' });
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="relative desktop:h-screen desktop:overflow-hidden desktop:motion-reduce:h-auto">
      <div ref={heroRef} data-night-scene className={`${LAYER} desktop:z-[1]`}>{children}</div>

      <section ref={expRef} data-night-scene id="experience" aria-label="experience and education" className={`hidden desktop:block ${LAYER} desktop:z-[2]`}>
        <TicketRail trackRef={railTrack} />
      </section>

      {/* out & about board, with the wooden post on its left edge (only seen during the sideways pan) */}
      <div ref={outRef} data-night-scene className="hidden desktop:absolute desktop:left-0 desktop:top-0 desktop:z-[2] desktop:flex desktop:h-screen desktop:w-max desktop:motion-reduce:relative desktop:motion-reduce:h-auto desktop:motion-reduce:w-full">
        <Post />
        <div className="relative h-screen w-screen shrink-0 overflow-hidden">
          <OutAndAbout />
        </div>
      </div>

      <Shutter />
      <Stamp />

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

      <SetPicker />
    </div>
  );
}
