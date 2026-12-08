'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useLayoutEffect, useRef, useState } from 'react';
import { Caveat } from 'next/font/google';
import gsap from 'gsap';
import Image from 'next/image';
import { FaLinkedin, FaGithub, FaEnvelope, FaFileAlt } from 'react-icons/fa';

const hand = Caveat({ subsets: ['latin'], weight: ['600', '700'], display: 'swap' });

/**
 * the café hero is a café counter. The espresso machine (with the GitHub
 * screen) is the centerpiece, one "now" order ticket is taped to it, and the
 * contact links are mugs hanging under a wall shelf. The scene shows at lg and
 * up; phones get their own badge hero.
 */

export type Order = { name: string; year: string; detail: string };

export const ORDERS: Order[] = [
  { name: 'voorhees cs academy', year: "'19–'23", detail: 'java, python, sql, ml' },
  { name: 'cs group', year: "'25–'26", detail: 'ai engineer intern: multi-agent itsm' },
  { name: 'taxflow', year: "'26–", detail: 'stripe + llm transaction classifier' },
  { name: "macy's", year: "'26–", detail: 'agents for 200+ merchants' },
  { name: 'rutgers oit', year: "'24–", detail: 'head supervisor, 200-person help desk' },
  { name: 'rutgers', year: "'23–'27", detail: 'cs + business analytics & it' },
];

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/leahhami',
  github: 'https://github.com/abstractcubism',
  email: 'mailto:leahhamiltonjobs@gmail.com',
};

const INK = '#2b2a26';

/* ---------- pieces ---------- */

const LINK_ROWS: [string, string, React.ReactNode][] = [
  ['linkedin', LINKS.linkedin, <FaLinkedin key="l" />],
  ['github', LINKS.github, <FaGithub key="g" />],
  ['résumé', '/resume', <FaFileAlt key="r" />],
  ['say hi', LINKS.email, <FaEnvelope key="e" />],
];
const ext = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

function Machine() {
  const groups = [160, 360];
  return (
    <svg viewBox="0 0 520 330" className="block h-auto w-full overflow-visible" aria-hidden="true">
      <g fill="none" stroke="#bdb6a6" strokeWidth="5" strokeLinecap="round">
        <path className="cafe-steam" d="M480 250 q-10 -20 0 -40 q10 -20 0 -40" />
        <path className="cafe-steam [animation-delay:1s]" d="M490 250 q-12 -24 0 -48 q12 -20 0 -44" />
        <path className="cafe-steam [animation-delay:2s]" d="M470 250 q-8 -20 0 -40" />
      </g>
      <g stroke={INK} strokeWidth="4">
        <path d="M70 46 h34 l-3 -24 h-28z" fill="#fffdf8" />
        <path d="M112 46 h34 l-3 -24 h-28z" fill="#fffdf8" />
        <path d="M374 46 h34 l-3 -24 h-28z" fill="#c8dcb0" />
        <path d="M416 46 h34 l-3 -24 h-28z" fill="#fffdf8" />
      </g>
      <rect x="22" y="44" width="476" height="20" rx="8" fill="#dcd8cf" stroke={INK} strokeWidth="4" />
      <rect x="40" y="64" width="440" height="230" fill="#6f8f52" stroke={INK} strokeWidth="4" />
      <path d="M30 64 h460 v120 q0 18 -18 18 h-424 q-18 0 -18 -18z" fill="#8fae6b" stroke={INK} strokeWidth="4" />
      <circle cx="98" cy="122" r="28" fill="#fffdf8" stroke={INK} strokeWidth="4" />
      <path d="M98 122 L114 108" stroke="#b0542e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="422" cy="122" r="28" fill="#fffdf8" stroke={INK} strokeWidth="4" />
      <path d="M422 122 L410 104" stroke="#b0542e" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 160 h380" stroke={INK} strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      {groups.map(x => (
        <g key={x}>
          <rect x={x - 34} y="200" width="68" height="24" rx="4" fill="#dcd8cf" stroke={INK} strokeWidth="4" />
          <rect x={x - 40} y="222" width="80" height="14" rx="4" fill="#c9c4b9" stroke={INK} strokeWidth="4" />
          <path d={`M${x + 38} 229 L${x + 96} 240`} stroke={INK} strokeWidth="12" strokeLinecap="round" />
          <path className="cafe-drip" d={`M${x - 8} 238 v18 M${x + 8} 238 v18`} stroke="#6b3e1f" strokeWidth="3" strokeDasharray="4 4" />
          <g transform={`translate(${x - 22} 250)`}>
            <path d="M2 0 h40 l-4 34 h-32z" fill="#fffdf8" stroke={INK} strokeWidth="4" />
            <path d="M42 8 q14 2 0 16" fill="none" stroke={INK} strokeWidth="4" />
          </g>
        </g>
      ))}
      <path d="M462 190 q14 30 6 62 l6 22" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M462 190 q14 30 6 62 l6 22" fill="none" stroke="#dcd8cf" strokeWidth="3" strokeLinecap="round" />
      <rect x="34" y="284" width="452" height="18" rx="5" fill="#dcd8cf" stroke={INK} strokeWidth="4" />
      <path d="M60 292 h400" stroke={INK} strokeWidth="2" strokeDasharray="6 6" />
      <rect x="60" y="302" width="40" height="28" fill={INK} />
      <rect x="420" y="302" width="40" height="28" fill={INK} />
    </svg>
  );
}

/** a little desk-bell "ding", synthesized so there's no audio file to load */
function playDing() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = 0.22;
  out.connect(ctx.destination);
  // bell partials: fundamental plus slightly inharmonic overtones
  [[1568, 1], [3920, 0.45], [5480, 0.22], [7840, 0.1]].forEach(([f, a]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(a, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (f < 2000 ? 1.6 : 0.7));
    o.connect(g).connect(out);
    o.start(now);
    o.stop(now + 1.7);
  });
  setTimeout(() => ctx.close(), 1900);
}

function Bell() {
  const [ding, setDing] = useState(0);
  return (
    <button
      type="button"
      onClick={() => { setDing(d => d + 1); playDing(); }}
      aria-label="ring the bell"
      className="group relative flex translate-y-[4px] flex-col items-center outline-none"
    >
      {ding > 0 && (
        <span key={ding} aria-hidden="true" className={`${hand.className} cafe-ding absolute -top-[1.7em] left-1/2 whitespace-nowrap text-[1.4em] font-bold text-[#b0542e]`}>
          ding!
        </span>
      )}
      <svg key={`b${ding}`} viewBox="0 0 70 46" className={`block w-[3.6em] ${ding ? 'cafe-ring' : ''} group-hover:-rotate-6 transition-transform group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[var(--color-accent)]`}>
        <rect x="31" y="4" width="8" height="6" rx="2" fill="#dcd8cf" stroke={INK} strokeWidth="3" />
        <path d="M10 38 Q10 12 35 10 Q60 12 60 38z" fill="#e2c46a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M20 30 Q22 18 32 16" stroke="#fff3c4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="4" y="37" width="62" height="9" rx="3" fill="#2b2a26" />
      </svg>
    </button>
  );
}

function Radio() {
  return (
    <div className="relative" aria-hidden="true">
      <span className={`${hand.className} absolute -left-2 -top-[4.3em] rotate-[-5deg] whitespace-nowrap text-[1.15em] text-[#b0542e]`}>♪ dj y on shuffle</span>
      <span className="absolute left-[5.2em] -top-[2.5em] h-[2.7em] w-[3px] rotate-[18deg] bg-[#2b2a26]" />
      <div className="relative h-[4.6em] w-[7.5em] rounded-[0.9em] border-4 border-[#2b2a26] bg-[#b0542e]">
        <span className="absolute left-2.5 top-2.5 h-11 w-11 rounded-full border-[3px] border-[#2b2a26] bg-[repeating-radial-gradient(#2b2a26_0_2px,#d78a63_2px_5px)] motion-safe:animate-[spin_6s_linear_infinite]" />
        <span className="absolute right-3 top-3 h-3.5 w-10 rounded-sm border-2 border-[#2b2a26] bg-[#fffdf8]" />
        <span className="absolute right-4 top-9 h-3 w-3 rounded-full border-2 border-[#2b2a26] bg-[#fffdf8]" />
        <span className="absolute right-9 top-9 h-3 w-3 rounded-full border-2 border-[#2b2a26] bg-[#fffdf8]" />
      </div>
    </div>
  );
}

/** green pendant lamp; the shade sits at (x, y) in the stage and its cord runs up out of view */
function Lamp({ x, y }: { x: string; y: string }) {
  return (
    <div className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: x, top: y }} aria-hidden="true">
      <span className="absolute bottom-full left-1/2 h-[100vh] w-[2px] -translate-x-1/2 bg-[#2b2a26]" />
      <svg viewBox="0 0 60 40" className="w-[3.8em]">
        <path d="M6 34 Q8 6 30 4 Q52 6 54 34z" fill="#23661a" stroke={INK} strokeWidth="3" />
        <ellipse cx="30" cy="35" rx="10" ry="4" fill="#ffe9a8" stroke={INK} strokeWidth="2.5" />
      </svg>
      <span className="-mt-2 h-24 w-32 rounded-full bg-[radial-gradient(#ffe9a855,#ffe9a800_70%)]" />
    </div>
  );
}

const MUG_COLORS: Record<string, string> = { linkedin: '#fffdf8', github: '#8fae6b', 'résumé': '#e2c46a', 'say hi': '#d78a63' };

function Mug({ name, href, icon, hanging }: { name: string; href: string; icon: React.ReactNode; hanging: boolean }) {
  const label = <span className={`${hand.className} text-[1.3em] font-bold leading-none text-[var(--color-accent)] group-hover:underline`}>{name}</span>;
  return (
    <a
      data-mug={hanging ? '' : undefined}
      href={href}
      {...ext(href)}
      aria-label={name}
      className={`group flex flex-col items-center transition-transform ${hanging ? 'origin-top hover:rotate-[8deg]' : 'origin-bottom hover:-translate-y-1.5 hover:rotate-[-6deg]'}`}
    >
      {!hanging && <span className="mb-1">{label}</span>}
      <span className="relative flex h-[3.4em] w-[3.6em] items-center justify-center rounded-b-[1em] border-[3px] border-[#2b2a26] text-[#2b2a26]" style={{ background: MUG_COLORS[name] }}>
        <span className="text-[1.25em] leading-none">{icon}</span>
        <span aria-hidden="true" className="absolute -right-[1.05em] top-2 h-7 w-4 rounded-r-full border-[3px] border-l-0 border-[#2b2a26]" />
      </span>
      {hanging && <span className="mt-1">{label}</span>}
    </a>
  );
}

/** wall shelf: radio and two mugs on top, two mugs hanging from hooks underneath */
function MugShelf() {
  const onTop = LINK_ROWS.filter(([n]) => n === 'résumé' || n === 'say hi');
  const hanging = LINK_ROWS.filter(([n]) => n === 'linkedin' || n === 'github');
  return (
    <div className="pointer-events-auto relative w-[28em]">
      <div className="flex items-end justify-between px-4">
        <div className="scale-[0.85] origin-bottom-left"><Radio /></div>
        <div className="flex items-end gap-6 pr-3">
          {onTop.map(([name, href, icon]) => <Mug key={name} name={name} href={href} icon={icon} hanging={false} />)}
        </div>
      </div>
      <div aria-hidden="true" className="h-[0.9em] rounded-[0.2em] border-[3px] border-[#2b2a26] bg-[#b98a5c]" />
      <ul className="flex justify-center gap-[3.5em] pr-[5em]">
        {hanging.map(([name, href, icon]) => (
          <li key={name} className="flex flex-col items-center">
            <span aria-hidden="true" className="h-4 w-[3px] bg-[#2b2a26]" />
            <Mug name={name} href={href} icon={icon} hanging />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** taped polaroid of leah, captioned with what she does */
function Polaroid() {
  return (
    <figure className="pointer-events-auto relative w-[10em] rotate-[5deg] bg-[#fffdf8] p-[0.55em] pb-0 shadow-[0_8px_18px_rgba(60,45,20,0.25)] transition-transform duration-300 hover:rotate-[1deg] hover:-translate-y-1">
      <span aria-hidden="true" className="absolute -top-3 left-1/2 z-[1] h-5 w-16 -translate-x-1/2 -rotate-[6deg] bg-[#e2c46a]/75" />
      <div className="relative aspect-[4/5] overflow-hidden bg-[#3a3a3a]">
        <Image src="/headshot.jpg" alt="leah hamilton" fill sizes="15vw" className="object-cover object-[50%_30%]" priority />
      </div>
      <figcaption className={`${hand.className} py-1.5 text-center leading-[1.05]`}>
        <span className="block text-[1.25em] font-bold text-[#2b2a26]">head barista</span>
        <span className="block text-[0.98em] text-[var(--color-accent)]">ai · data · software</span>
      </figcaption>
    </figure>
  );
}

/** one order ticket taped to the machine: the landing zooms into it and it becomes the experience corkboard */
function TuckedTicket() {
  return (
    <a href="#experience" data-ticket data-hero-zoom aria-label="now: macy's, see all my experience" className="pointer-events-auto absolute -left-[5.5em] top-[42%] block w-[9.5em] rotate-[-8deg] bg-[#fffdf8] px-2.5 pb-3 pt-2 shadow-[0_6px_12px_rgba(60,45,20,0.22)] transition-transform hover:rotate-[-3deg] hover:-translate-y-1">
      <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[4deg] bg-[#c8dcb0]/80" />
      <div className="mb-1.5 flex justify-between border-b border-dashed border-[#cfc6b4] pb-1 font-mono text-[0.58em] tracking-[0.14em] text-[#77726a]">
        <span>NOW</span><span>&apos;26–</span>
      </div>
      <div className={`${hand.className} text-[1.35em] font-bold leading-none`}>macy&apos;s</div>
      <div className="mt-1 font-mono text-[0.66em] leading-snug text-[#77726a]">agents for 200+ merchants</div>
      <div className={`${hand.className} mt-1.5 text-[1em] leading-tight text-[#b0542e]`}>see every order ↓</div>
    </a>
  );
}

/* ---------- scene (lg+) ---------- */

/**
 * Everything on the wall and counter lives on one "stage" with the 1440x634
 * proportions it was designed at. The stage sits on the counter, fills the
 * wall height (or the width, on narrow-tall screens) and everything inside is
 * sized in em off the stage's own font size, so the scene scales as one piece
 * from laptops to ultrawides instead of drifting apart.
 */
const STAGE_W = 'min(100cqw, calc(100cqh * 1440 / 634))';

/**
 * `machineScreen` is an optional slot drawn on the espresso machine's front
 * panel (the blank area between the two gauges), e.g. a tiny pixel display.
 * The slot box is ~30% x 13% of the machine; children should fill it.
 */
export default function HeroCafe({ start, machineScreen }: { start: boolean; machineScreen?: React.ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!start || !scene.current) return;
    if (!window.matchMedia(`${DESKTOP_LAYOUT_QUERY} and (min-width: 64rem) and (prefers-reduced-motion: no-preference)`).matches) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-ticket]', { yPercent: -40, rotation: -20, opacity: 0, duration: 0.6, ease: 'back.out(1.6)', delay: 0.4, clearProps: 'transform,opacity' });
      gsap.from('[data-mug]', { rotation: 14, transformOrigin: '50% 0%', duration: 1.1, ease: 'elastic.out(1, 0.35)', stagger: 0.08, delay: 0.5, clearProps: 'transform' });
    }, scene);
    return () => ctx.revert();
  }, [start]);

  return (
    <div ref={scene} data-no-glow className="pointer-events-none absolute inset-0 z-[5] hidden desktop:lg:block">
      {/* back wall tiles */}
      <div data-night-surface="tiles"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[calc(20vh+1.4rem)] h-[25vh]"
        style={{
          backgroundColor: '#eef0e4',
          backgroundImage: 'linear-gradient(#d9dccb 2px,transparent 2px),linear-gradient(90deg,#d9dccb 2px,transparent 2px)',
          backgroundSize: '4rem 2rem',
        }}
      />

      {/* the wall above the counter: a size container the stage measures */}
      <div className="absolute inset-x-0 top-0 bottom-[calc(20vh+1.4rem)] [container-type:size]">
        <div
          className="absolute bottom-0 left-1/2 aspect-[1440/634] -translate-x-1/2 [--spacing:0.25em]"
          style={{ width: STAGE_W, fontSize: `calc(${STAGE_W} / 90)` }}
        >
          <Lamp x="45%" y="22.7%" />
          <Lamp x="58%" y="14.2%" />

          {/* wall shelf: radio and two mugs on top, two hanging below */}
          <div className="absolute right-[5%] top-[22.7%]"><MugShelf /></div>

          {/* polaroid taped to the wall */}
          <div className="absolute left-[17%] top-[54%]"><Polaroid /></div>

          {/* the espresso machine, with the "now" ticket taped to it */}
          <div className="absolute bottom-0 left-[38%] w-[31.5em] translate-y-[2px]">
            <Machine />
            {machineScreen && (
              <div data-machine-screen className="pointer-events-auto absolute left-[33%] top-[25%] h-[15%] w-[34%]">{machineScreen}</div>
            )}
            <TuckedTicket />
          </div>

          <div className="pointer-events-auto absolute bottom-0 right-[6%]"><Bell /></div>
        </div>
      </div>

      {/* counter */}
      <div aria-hidden="true" data-night-surface="counter" className="absolute inset-x-0 bottom-[20vh] h-[1.4rem] border-y-[3px] border-[#2b2a26] bg-[linear-gradient(#cfa676,#b98a5c)]" />
      <div aria-hidden="true" data-night-surface="floor" className="absolute inset-x-0 bottom-0 h-[20vh] bg-[repeating-linear-gradient(90deg,#a87a4d_0_2.9rem,#9a6d43_2.9rem_3.1rem)]" />
    </div>
  );
}
