'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { hand } from './handFont';
import s from './BadgeHero.module.css';

/**
 * Phone landing: a café staff badge hanging from a lanyard. It swings when
 * you drag it or tilt / shake the phone, and flips over to a regulars punch
 * card that holds the page links. Socials are enamel pins on the lanyard and
 * a few sticker charms dangle off the bottom.
 */

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/leahhami',
  github: 'https://github.com/abstractcubism',
  email: 'mailto:leahhamiltonjobs@gmail.com',
};

/** total height the rig needs (in rem) before it gets scaled down */
const RIG_HEIGHT_REM = 48;

type Swing = {
  el: HTMLElement;
  a: number; // angle relative to the parent, degrees
  v: number;
  acc: number;
  abs: number; // angle in the world
  k: number; // stiffness
  d: number; // damping
  parent: Swing | null;
  drag: boolean;
  twist: HTMLElement | null;
};

const FlipIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" />
  </svg>
);

const CHARMS = [
  { href: '/about', label: 'about me', src: '/stickers/profilesticker.png', left: '20%', ring: 1.6, pose: -14, k: 36 },
  { href: '/projects', label: 'projects', src: '/stickers/matchasticker.png', left: '50%', ring: 2.6, pose: 8, k: 30 },
  { href: '/resume', label: 'résumé', src: '/stickers/recieptsticker.png', left: '80%', ring: 1.2, pose: 16, k: 40 },
];

export default function BadgeHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const draggedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const rig = rigRef.current;
    if (!root || !rig) return;

    // shrink the rig on short screens so the jump links stay visible
    const fit = () => {
      const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const f = Math.min(1, root.clientHeight / (RIG_HEIGHT_REM * remPx));
      rig.style.setProperty('--fit', f.toFixed(3));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);

    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-swing]'));
    const swings: Swing[] = els.map(el => ({
      el,
      a: +(el.dataset.pose || 0),
      v: 0,
      acc: 0,
      abs: 0,
      k: +(el.dataset.k || 30),
      d: +(el.dataset.d || 1.4),
      parent: null,
      drag: false,
      twist: el.querySelector<HTMLElement>(':scope > [data-hang] [data-twist]'),
    }));
    swings.forEach(sw => {
      const p = sw.el.parentElement?.closest<HTMLElement>('[data-swing]');
      sw.parent = p ? swings.find(x => x.el === p) ?? null : null;
    });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) swings.forEach(sw => (sw.a = 0));

    let gravity = 0;
    let impulse = 0;
    let raf = 0;
    let last = performance.now();
    let t = 0;

    const render = () => {
      for (const sw of swings) {
        sw.abs = (sw.parent ? sw.parent.abs : 0) + sw.a;
        sw.el.style.transform = `rotate(${sw.a.toFixed(2)}deg)`;
        if (sw.twist) sw.twist.style.setProperty('--tw', Math.max(-25, Math.min(25, -sw.v * 0.35)).toFixed(2));
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      t += dt;
      for (const sw of swings) {
        const pAbs = sw.parent ? sw.parent.abs : 0;
        if (!sw.drag) {
          const breeze = Math.sin(t * 0.7 + sw.k) * 0.8;
          sw.acc =
            -sw.k * (sw.a - (gravity - pAbs)) -
            sw.d * sw.v +
            breeze +
            (sw.parent ? -sw.parent.acc * 0.85 : 0) +
            impulse * (sw.parent ? 1.6 : 1);
          sw.v += sw.acc * dt;
          sw.a = Math.max(-75, Math.min(75, sw.a + sw.v * dt));
        } else sw.acc = 0;
      }
      impulse = 0;
      render();
      raf = requestAnimationFrame(frame);
    };
    render();
    if (reduce) return () => ro.disconnect();
    raf = requestAnimationFrame(frame);

    /* ---- drag to swing; a tap still works as a tap ---- */
    let active: { sw: Swing; x: number; y: number; moved: boolean; lastA: number; lastT: number } | null = null;
    const down = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-swing]');
      const sw = el && swings.find(x => x.el === el);
      if (!sw) return;
      draggedRef.current = false;
      active = { sw, x: e.clientX, y: e.clientY, moved: false, lastA: sw.a, lastT: performance.now() };
    };
    const move = (e: PointerEvent) => {
      if (!active) return;
      const { sw } = active;
      if (!active.moved && Math.hypot(e.clientX - active.x, e.clientY - active.y) < 8) return;
      active.moved = true;
      draggedRef.current = true;
      sw.drag = true;
      const r = sw.el.getBoundingClientRect();
      const ang = (-Math.atan2(e.clientX - r.left, e.clientY - r.top) * 180) / Math.PI;
      const na = Math.max(-70, Math.min(70, ang - (sw.parent ? sw.parent.abs : 0)));
      const now = performance.now();
      sw.v = ((na - active.lastA) / Math.max(0.008, (now - active.lastT) / 1000)) * 0.6;
      active.lastA = na;
      active.lastT = now;
      sw.a = na;
    };
    const up = () => {
      if (!active) return;
      active.sw.drag = false;
      active = null;
      askMotion(); // iOS only lets us ask from a tap on the badge
    };
    // swallow the click that ends a drag so links / the flip don't fire
    const click = (e: MouseEvent) => {
      if (draggedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        draggedRef.current = false;
      }
    };

    /* ---- phone motion: tilt sets which way is down, a shake kicks it ---- */
    let motionAsked = false;
    const onMotion = (e: DeviceMotionEvent) => {
      const g = e.accelerationIncludingGravity;
      if (!g || g.x == null || g.y == null) return;
      const flip = g.y < 0 ? -1 : 1; // iOS and Android disagree on sign
      const ang = (Math.atan2(g.x * flip, Math.abs(g.y) + 0.5) * 180) / Math.PI;
      gravity += (Math.max(-40, Math.min(40, ang)) - gravity) * 0.2;
      const a = e.acceleration;
      if (a && a.x != null && Math.abs(a.x) > 1.2) impulse += -a.x * 22 * flip;
    };
    type PermissionAPI = { requestPermission?: () => Promise<'granted' | 'denied'> };
    const askMotion = () => {
      if (motionAsked || typeof DeviceMotionEvent === 'undefined') return;
      motionAsked = true;
      const req = (DeviceMotionEvent as unknown as PermissionAPI).requestPermission;
      if (req) {
        // iOS: must be asked from a tap
        req()
          .then(r => r === 'granted' && window.addEventListener('devicemotion', onMotion))
          .catch(() => {});
      } else window.addEventListener('devicemotion', onMotion);
    };
    // Android etc. need no permission, so listen straight away
    const needsPermission = typeof DeviceMotionEvent !== 'undefined' && 'requestPermission' in DeviceMotionEvent;
    if (!needsPermission) askMotion();

    root.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    root.addEventListener('click', click, true);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      root.removeEventListener('click', click, true);
      window.removeEventListener('devicemotion', onMotion);
    };
  }, []);

  const toggle = () => setFlipped(f => !f);

  return (
    <div ref={rootRef} className={s.root} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <div ref={rigRef} className={s.rig}>
        <div data-swing data-pose="-22" data-k="26" className={s.swing} style={{ left: 0, top: '-6.6rem' }}>
          <div data-hang className={s.hang}>
            <div className={s.lanyard}>
              <div className={`${s.strap} ${s.strapL}`} />
              <div className={`${s.strap} ${s.strapR}`} />
              <div className={s.tab} />
              <a
                className={s.pin}
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="linkedin"
                style={{ left: '2.4rem', top: '7.1rem', background: '#2c5f9e', color: '#fff', transform: 'rotate(-8deg)' }}
              >
                <FaLinkedinIn />
              </a>
              <a
                className={s.pin}
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="github"
                style={{ right: '2.85rem', top: '8.45rem', background: '#2b2a26', color: '#fff', transform: 'rotate(10deg)' }}
              >
                <FaGithub />
              </a>
              <a
                className={s.pin}
                href={LINKS.email}
                aria-label="email leah"
                style={{ left: '3.9rem', top: '11.1rem', background: '#f3cf93', color: '#2b2a26', width: '2.3rem', height: '2.3rem', fontSize: '1rem' }}
              >
                <HiOutlineMail />
              </a>
            </div>
            <div className={s.clip} />

            <div data-twist className={`${s.card} ${s.twist} ${flipped ? s.flipped : ''}`}>
              <div className={s.flipper}>
                {/* front: staff id. The whole face is the flip button. */}
                <button
                  type="button"
                  className={`${s.face} ${s.front}`}
                  onClick={toggle}
                  aria-pressed={flipped}
                  aria-label="Leah Hamilton, your next ai engineer. Flip the badge for the menu"
                  tabIndex={flipped ? -1 : 0}
                >
                  <span className={s.slot} />
                  <span className={s.band}>
                    <b>the leah café</b>
                    <span>STAFF</span>
                  </span>
                  <span className={s.photo}>
                    <Image src="/headshot.jpg" alt="" fill sizes="8rem" priority style={{ objectFit: 'cover', objectPosition: '50% 25%' }} />
                    <Image src="/stickers/matchasticker.png" alt="" width={52} height={52} className={s.photoSticker} />
                  </span>
                  <span className={s.name}>Leah Hamilton</span>
                  <span className={s.role} style={{ fontFamily: 'var(--font-sans)' }}>your next ai engineer</span>
                  <span className={s.sub}>rutgers cs + ba · class of &apos;27</span>
                  <span className={s.foot}>
                    <span className={s.bars} />
                    <span className={s.flipTag}>
                      <FlipIcon />
                      flip for menu
                    </span>
                  </span>
                </button>

                {/* back: regulars card = the menu */}
                <nav className={`${s.face} ${s.back}`} aria-label="menu" aria-hidden={!flipped}>
                  <div className={s.slot} />
                  <div className={s.hd}>
                    <b>
                      regulars
                      <br />
                      card
                    </b>
                    <Image src="/stickers/profilesticker.png" alt="" width={45} height={45} className={s.hdSticker} />
                  </div>
                  <div className={s.grid}>
                    {[
                      ['/projects', 'projects', '4 brewing'],
                      ['/about', 'about', 'the barista'],
                      ['/resume', 'résumé', 'pdf'],
                    ].map(([href, label, note]) => (
                      <Link key={href} href={href} className={`${s.cell} ${s.stamped}`} tabIndex={flipped ? 0 : -1}>
                        <span className={s.mark} />
                        <span>
                          <b>{label}</b>
                          <i>{note}</i>
                        </span>
                      </Link>
                    ))}
                    <a href={LINKS.email} className={`${s.cell} ${s.stamped}`} tabIndex={flipped ? 0 : -1}>
                      <span className={s.mark} />
                      <span>
                        <b>say hi</b>
                        <i>email</i>
                      </span>
                    </a>
                    <div className={s.cell}>
                      your
                      <br />
                      stamp
                    </div>
                    <div className={s.cell}>
                      free
                      <br />
                      hire ✦
                    </div>
                  </div>
                  <div className={s.backTag}>
                    <button type="button" className={s.flipTag} onClick={toggle} tabIndex={flipped ? 0 : -1}>
                      <FlipIcon />
                      flip back
                    </button>
                  </div>
                </nav>
              </div>

              {/* dangly dudes */}
              {CHARMS.map(c => (
                <div key={c.href} data-swing data-pose={c.pose} data-k={c.k} data-d="1.1" className={s.swing} style={{ left: c.left, top: '100%' }}>
                  <Link data-hang href={c.href} className={`${s.hang} ${s.charm}`} aria-label={c.label}>
                    <span className={s.jumpRing} style={{ height: `${c.ring}rem` }} />
                    <span className={s.charmImg}>
                      <Image src={c.src} alt="" fill sizes="3.6rem" style={{ objectFit: 'contain' }} />
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={s.jump}>
        or jump to
        <br />
        <Link href="/projects">projects</Link>
        <Link href="/about">about</Link>
        <Link href="/resume">résumé</Link>
      </div>
    </div>
  );
}
