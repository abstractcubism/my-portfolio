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
        <span key={ding} aria-hidden="true" className={`${hand.className} cafe-ding absolute -top-[2.4rem] left-1/2 whitespace-nowrap text-[1.4rem] font-bold text-[#b0542e]`}>
          ding!
        </span>
      )}
      <svg key={`b${ding}`} viewBox="0 0 70 46" className={`block w-[3.6rem] ${ding ? 'cafe-ring' : ''} group-hover:-rotate-6 transition-transform group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[var(--color-accent)]`}>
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
      <span className={`${hand.className} absolute -left-2 -top-[4.3rem] rotate-[-5deg] whitespace-nowrap text-[1.15rem] text-[#b0542e]`}>♪ dj y on shuffle</span>
      <span className="absolute left-[5.2rem] -top-[2.5rem] h-[2.7rem] w-[3px] rotate-[18deg] bg-[#2b2a26]" />
      <div className="relative h-[4.6rem] w-[7.5rem] rounded-[0.9rem] border-4 border-[#2b2a26] bg-[#b0542e]">
        <span className="absolute left-2.5 top-2.5 h-11 w-11 rounded-full border-[3px] border-[#2b2a26] bg-[repeating-radial-gradient(#2b2a26_0_2px,#d78a63_2px_5px)] motion-safe:animate-[spin_6s_linear_infinite]" />
        <span className="absolute right-3 top-3 h-3.5 w-10 rounded-sm border-2 border-[#2b2a26] bg-[#fffdf8]" />
        <span className="absolute right-4 top-9 h-3 w-3 rounded-full border-2 border-[#2b2a26] bg-[#fffdf8]" />
        <span className="absolute right-9 top-9 h-3 w-3 rounded-full border-2 border-[#2b2a26] bg-[#fffdf8]" />
      </div>
    </div>
  );
}

/** green pendant lamp hanging from the top of the hero, with a soft glow */
function Lamp({ x, h }: { x: string; h: string }) {
  return (
    <div className="absolute top-0 flex flex-col items-center" style={{ left: x }} aria-hidden="true">
      <span className="w-[2px] bg-[#2b2a26]" style={{ height: h }} />
      <svg viewBox="0 0 60 40" className="w-[3.8rem]">
        <path d="M6 34 Q8 6 30 4 Q52 6 54 34z" fill="#23661a" stroke={INK} strokeWidth="3" />
        <ellipse cx="30" cy="35" rx="10" ry="4" fill="#ffe9a8" stroke={INK} strokeWidth="2.5" />
      </svg>
      <span className="-mt-2 h-24 w-32 rounded-full bg-[radial-gradient(#ffe9a855,#ffe9a800_70%)]" />
    </div>
  );
}

/** decorative cake-stand dome with one croissant */
function PastryDome() {
  return (
    <svg viewBox="0 0 110 100" className="w-[6.5rem]" aria-hidden="true">
      <path d="M14 78 Q14 18 55 16 Q96 18 96 78z" fill="#ffffff80" stroke={INK} strokeWidth="3.5" />
      <circle cx="55" cy="12" r="5" fill="#dcd8cf" stroke={INK} strokeWidth="3" />
      <path d="M26 66 q-2 -24 14 -36" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g transform="translate(25 48) scale(0.75)">
        <g fill="#d99a4e" stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
          <ellipse cx="11" cy="33" rx="8" ry="6" transform="rotate(-35 11 33)" />
          <ellipse cx="69" cy="33" rx="8" ry="6" transform="rotate(35 69 33)" />
          <ellipse cx="24" cy="29" rx="10" ry="11" transform="rotate(-18 24 29)" />
          <ellipse cx="56" cy="29" rx="10" ry="11" transform="rotate(18 56 29)" />
          <ellipse cx="40" cy="27" rx="13" ry="14" />
        </g>
      </g>
      <rect x="8" y="78" width="94" height="7" rx="3" fill="#8fae6b" stroke={INK} strokeWidth="3" />
      <path d="M48 85 h14 l4 13 h-22z" fill="#8fae6b" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

function Plant() {
  return (
    <svg viewBox="0 0 70 100" className="w-[3.8rem]" aria-hidden="true">
      <g fill="#6f8f52" stroke={INK} strokeWidth="3">
        <path d="M35 62 C20 50 8 40 12 20 C28 26 34 42 35 62z" />
        <path d="M35 62 C50 48 62 36 58 14 C42 22 36 40 35 62z" />
        <path d="M35 62 C33 40 34 22 36 4 C44 22 42 44 35 62z" fill="#8fae6b" />
      </g>
      <path d="M16 60 h38 l-5 38 h-28z" fill="#d78a63" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="13" y="56" width="44" height="9" rx="2" fill="#b0542e" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

function TipJarSmall() {
  return (
    <span aria-hidden="true" className="relative block h-[4.6rem] w-[3.6rem] overflow-hidden rounded-[0.5rem_0.5rem_0.9rem_0.9rem] border-[3px] border-[#2b2a26] bg-white/60">
      <span className="absolute -inset-x-1 -top-1 h-3 border-b-[3px] border-[#2b2a26] bg-[#dcd8cf]" />
      <span className="absolute bottom-1 left-1.5 h-3 w-6 rotate-[-12deg] border-2 border-[#2b2a26] bg-[#c8dcb0]" />
      <span className="absolute bottom-2 right-1.5 h-4 w-4 rounded-full border-2 border-[#2b2a26] bg-[#e2c46a]" />
      <span className={`${hand.className} absolute inset-x-1 top-[1.3rem] rotate-[-4deg] border-2 border-[#2b2a26] bg-[#fffdf8] text-center text-[0.85rem] font-bold leading-tight text-[var(--color-accent)]`}>tips ♡</span>
    </span>
  );
}

function ShelfJar({ fill, label }: { fill: string; label?: string }) {
  return (
    <span aria-hidden="true" className="relative block h-[3.2rem] w-[2.4rem] rounded-[0.4rem_0.4rem_0.7rem_0.7rem] border-[3px] border-[#2b2a26] bg-white/60">
      <span className="absolute -inset-x-[3px] -top-[3px] h-2.5 rounded-t-[0.3rem] border-[3px] border-[#2b2a26] bg-[#b98a5c]" />
      <span className="absolute inset-x-[2px] bottom-[2px] h-[55%] rounded-b-[0.5rem]" style={{ background: fill }} />
      {label && <span className={`${hand.className} absolute inset-x-0 top-[1.1rem] rotate-[-4deg] bg-[#fffdf8] text-center text-[0.7rem] leading-tight text-[#2b2a26]`}>{label}</span>}
    </span>
  );
}

function MugShelf() {
  const colors = ['#fffdf8', '#8fae6b', '#e2c46a', '#d78a63'];
  return (
    <div className="pointer-events-auto relative w-[min(30vw,28rem)]">
      <div className="flex items-end justify-between px-4">
        <div className="scale-[0.85] origin-bottom-left"><Radio /></div>
        {(
          <div className="flex items-end gap-1.5">
            <ShelfJar fill="repeating-radial-gradient(circle at 30% 40%,#6b3e1f 0 3px,#8a5a33 3px 6px)" />
            <ShelfJar fill="#8fae6b" />
            <span aria-hidden="true" className="flex flex-col">
              <span className="h-[0.7rem] w-[3.4rem] rounded-[2px] border-2 border-[#2b2a26] bg-[#c8dcb0]" />
              <span className="h-[0.7rem] w-[3.1rem] rounded-[2px] border-2 border-t-0 border-[#2b2a26] bg-[#d78a63]" />
              <span className="h-[0.7rem] w-[3.5rem] rounded-[2px] border-2 border-t-0 border-[#2b2a26] bg-[#e2c46a]" />
            </span>
          </div>
        )}
        <svg viewBox="0 0 60 70" className="w-[2.6rem]" aria-hidden="true">
          <path d="M30 68 C18 50 14 32 30 8 C46 32 42 50 30 68z" fill="#6f8f52" stroke={INK} strokeWidth="3" />
          <path d="M30 66 V20" stroke={INK} strokeWidth="2.5" />
        </svg>
      </div>
      <div aria-hidden="true" className="h-[0.9rem] rounded-[0.2rem] border-[3px] border-[#2b2a26] bg-[#b98a5c]" />
      <ul className="flex justify-around px-3">
        {LINK_ROWS.map(([name, href, icon], i) => (
          <li key={name} className="flex flex-col items-center">
            <span aria-hidden="true" className="h-4 w-[3px] bg-[#2b2a26]" />
            <a data-mug href={href} {...ext(href)} aria-label={name} className="group flex origin-top flex-col items-center transition-transform hover:rotate-[8deg]">
              <span className="relative flex h-[3.4rem] w-[3.6rem] items-center justify-center rounded-b-[1rem] border-[3px] border-[#2b2a26] text-[1.25rem] text-[#2b2a26]" style={{ background: colors[i] }}>
                {icon}
                <span aria-hidden="true" className="absolute -right-[1.05rem] top-2 h-7 w-4 rounded-r-full border-[3px] border-l-0 border-[#2b2a26]" />
              </span>
              <span className={`${hand.className} mt-1 text-[1.3rem] font-bold leading-none text-[var(--color-accent)] group-hover:underline`}>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** taped polaroid of leah, captioned with what she does */
function Polaroid() {
  return (
    <figure className="pointer-events-auto relative w-[min(11vw,11rem)] rotate-[5deg] bg-[#fffdf8] p-[0.55rem] pb-0 shadow-[0_8px_18px_rgba(60,45,20,0.25)] transition-transform duration-300 hover:rotate-[1deg] hover:-translate-y-1">
      <span aria-hidden="true" className="absolute -top-3 left-1/2 z-[1] h-5 w-16 -translate-x-1/2 -rotate-[6deg] bg-[#e2c46a]/75" />
      <div className="relative aspect-[4/5] overflow-hidden bg-[#3a3a3a]">
        <Image src="/headshot.jpg" alt="leah hamilton" fill sizes="12rem" className="object-cover object-[50%_30%]" priority />
      </div>
      <figcaption className={`${hand.className} py-1.5 text-center leading-[1.05]`}>
        <span className="block text-[1.25rem] font-bold text-[#2b2a26]">head barista</span>
        <span className="block text-[0.98rem] text-[var(--color-accent)]">ai · data · software</span>
      </figcaption>
    </figure>
  );
}

/** one order ticket taped to the machine: the landing zooms into it and it becomes the experience corkboard */
function TuckedTicket() {
  return (
    <a href="#experience" data-ticket data-hero-zoom aria-label="now: macy's, see all my experience" className="pointer-events-auto absolute -left-[5.5rem] top-[42%] block w-[9.5rem] rotate-[-8deg] bg-[#fffdf8] px-2.5 pb-3 pt-2 shadow-[0_6px_12px_rgba(60,45,20,0.22)] transition-transform hover:rotate-[-3deg] hover:-translate-y-1">
      <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[4deg] bg-[#c8dcb0]/80" />
      <div className="mb-1.5 flex justify-between border-b border-dashed border-[#cfc6b4] pb-1 font-mono text-[0.58rem] tracking-[0.14em] text-[#77726a]">
        <span>NOW</span><span>&apos;26–</span>
      </div>
      <div className={`${hand.className} text-[1.35rem] font-bold leading-none`}>macy&apos;s</div>
      <div className="mt-1 font-mono text-[0.66rem] leading-snug text-[#77726a]">agents for 200+ merchants</div>
      <div className={`${hand.className} mt-1.5 text-[1rem] leading-tight text-[#b0542e]`}>see every order ↓</div>
    </a>
  );
}

/* ---------- scene (lg+) ---------- */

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
      <Lamp x="calc(45vw - 1.9rem)" h="16vh" />
      <Lamp x="calc(58vw - 1.9rem)" h="10vh" />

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

      {/* polaroid taped to the wall */}
      <div className="absolute left-[17vw] top-[41vh]"><Polaroid /></div>

      {/* wall shelf: radio, jars, and the link mugs on hooks */}
      <div className="absolute right-[5vw] top-[16vh]"><MugShelf /></div>

      {/* things on the counter */}
      <div className="pointer-events-auto absolute bottom-[calc(20vh+1.4rem)] left-[max(2rem,6vw)] flex items-end gap-4">
        <TipJarSmall />
        <Plant />
      </div>
      <div className="absolute bottom-[calc(20vh+1.4rem)] left-[38vw] w-[min(36vw,56vh)] translate-y-[2px]">
        <Machine />
        {machineScreen && (
          <div data-machine-screen className="pointer-events-auto absolute left-[33%] top-[25%] h-[15%] w-[34%]">{machineScreen}</div>
        )}
        <TuckedTicket />
      </div>
      <div className="pointer-events-auto absolute bottom-[calc(20vh+1.4rem)] right-[6vw] flex items-end gap-[2vw]">
        <Bell />
        <PastryDome />
      </div>

      {/* counter */}
      <div aria-hidden="true" data-night-surface="counter" className="absolute inset-x-0 bottom-[20vh] h-[1.4rem] border-y-[3px] border-[#2b2a26] bg-[linear-gradient(#cfa676,#b98a5c)]" />
      <div aria-hidden="true" data-night-surface="floor" className="absolute inset-x-0 bottom-0 h-[20vh] bg-[repeating-linear-gradient(90deg,#a87a4d_0_2.9rem,#9a6d43_2.9rem_3.1rem)]" />
    </div>
  );
}
