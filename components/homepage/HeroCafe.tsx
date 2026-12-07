'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Caveat } from 'next/font/google';
import gsap from 'gsap';
import { FaLinkedin, FaGithub, FaEnvelope, FaFileAlt } from 'react-icons/fa';

const hand = Caveat({ subsets: ['latin'], weight: ['600', '700'], display: 'swap' });

/**
 * the café hero is a café counter. Work + school hang as order
 * tickets on the rail, the espresso machine sits on the counter, and the
 * pastry case / tip jar are the contact links. The scene shows at lg and up;
 * the phone hero is left plain on purpose (a separate phone design is planned).
 */

export type Order = { name: string; year: string; detail: string };

/** the hero rail only shows a few recent orders; the full timeline lives further down */
const ON_RAIL = ['cs group', "macy's", 'rutgers'];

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

const TILT = [-4, 3, -2, 4, -3, 2];
const INK = '#2b2a26';

/* ---------- pieces ---------- */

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

const Croissant = () => (
  <svg viewBox="0 0 80 46" className="w-[4rem]" aria-hidden="true">
    <g fill="#d99a4e" stroke={INK} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="11" cy="33" rx="8" ry="6" transform="rotate(-35 11 33)" />
      <ellipse cx="69" cy="33" rx="8" ry="6" transform="rotate(35 69 33)" />
      <ellipse cx="24" cy="29" rx="10" ry="11" transform="rotate(-18 24 29)" />
      <ellipse cx="56" cy="29" rx="10" ry="11" transform="rotate(18 56 29)" />
      <ellipse cx="40" cy="27" rx="13" ry="14" />
    </g>
    <path d="M34 18 q6 -4 12 0 M19 24 q4 -3 8 -1 M53 23 q4 -2 8 1" stroke="#f3cf93" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
);
const Cookie = () => (
  <svg viewBox="0 0 60 44" className="w-[3.4rem]" aria-hidden="true">
    <ellipse cx="30" cy="26" rx="26" ry="14" fill="#c98f52" stroke={INK} strokeWidth="3.5" />
    {[[18, 22], [32, 20], [40, 30], [24, 31], [44, 22]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={INK} />
    ))}
  </svg>
);
const Roll = () => (
  <svg viewBox="0 0 60 44" className="w-[3.4rem]" aria-hidden="true">
    <ellipse cx="30" cy="26" rx="25" ry="15" fill="#e7c48d" stroke={INK} strokeWidth="3.5" />
    <path d="M30 26 m-4 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -16 0 a13 13 0 1 1 26 0" fill="none" stroke="#9a6d43" strokeWidth="2.5" />
    <path d="M14 18 q8 -6 14 0 q8 -6 16 0" stroke="#fffdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

/** a little pile of one pastry on a plate */
function Plate({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative flex items-end justify-center px-1 pb-[0.35rem]">
      <svg viewBox="0 0 100 14" className="absolute bottom-0 left-1/2 w-[7rem] -translate-x-1/2" aria-hidden="true">
        <ellipse cx="50" cy="7" rx="47" ry="5.5" fill="#fffdf8" stroke={INK} strokeWidth="3" />
      </svg>
      <span className="relative -mr-5 translate-y-[0.15rem] scale-90 opacity-95">{children}</span>
      <span className="relative z-[1]">{children}</span>
    </span>
  );
}

function Pastry({ href, name, icon, tilt, children }: { href: string; name: string; icon: React.ReactNode; tilt: number; children: React.ReactNode }) {
  const external = href.startsWith('http');
  const inner = (
    <>
      {/* inside the glass, resting on the tray */}
      <span className="flex h-[5.4rem] items-end pb-[0.55rem]">
        <span className="transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:rotate-[-3deg]">
          <Plate>{children}</Plate>
        </span>
      </span>
      {/* price-card style label on the case front */}
      <span className="flex h-[3rem] items-center">
        <span
          className="flex items-center gap-1.5 whitespace-nowrap border-2 border-[#2b2a26] bg-[#fffdf8] px-2.5 py-1 leading-none shadow-[0_3px_0_#2b2a26] transition-transform group-hover:-translate-y-0.5 group-hover:bg-[#eef4e6] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[var(--color-accent)]"
          style={{ rotate: `${tilt}deg` }}
        >
          <span className="text-[1.05rem] text-[var(--color-accent)]">{icon}</span>
          <b className={`${hand.className} text-[1.4rem] text-[var(--color-accent)]`}>{name}</b>
        </span>
      </span>
    </>
  );
  const cls = 'group flex flex-col items-center outline-none';
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={name}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

function PastryCase() {
  return (
    <div className="relative h-[8.4rem] w-[min(27vw,26rem)]">
      {/* glass box */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[5.4rem] rounded-t-[1.1rem] border-4 border-b-0 border-[#2b2a26] bg-[linear-gradient(180deg,#ffffffb0,#e9f1ea90)]">
        <span className="absolute left-3 top-2 h-[80%] w-10 -skew-x-12 bg-[linear-gradient(100deg,#fff0,#fffa,#fff0)]" />
        <span className="absolute right-6 top-2 h-[60%] w-4 -skew-x-12 bg-[linear-gradient(100deg,#fff0,#fff8,#fff0)]" />
        {/* tray the plates sit on */}
        <span className="absolute inset-x-0 bottom-0 h-[0.55rem] border-t-[3px] border-[#2b2a26] bg-[#e8dcc4]" />
      </div>
      {/* case base */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3rem] border-4 border-[#2b2a26] bg-[#8fae6b]">
        <span className="absolute inset-x-0 top-0 h-[0.35rem] bg-[#dcd8cf]" />
      </div>
      <div className="absolute inset-x-1 top-0 bottom-0 flex justify-around">
        <Pastry href={LINKS.linkedin} name="linkedin" icon={<FaLinkedin />} tilt={-3}><Croissant /></Pastry>
        <Pastry href={LINKS.github} name="github" icon={<FaGithub />} tilt={2}><Cookie /></Pastry>
        <Pastry href="/resume" name="résumé" icon={<FaFileAlt />} tilt={-2}><Roll /></Pastry>
      </div>
    </div>
  );
}

function Bell() {
  const [ding, setDing] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setDing(d => d + 1)}
      aria-label="ring the bell"
      className="group relative flex flex-col items-center outline-none"
    >
      {ding > 0 && (
        <span key={ding} aria-hidden="true" className={`${hand.className} cafe-ding absolute -top-[2.4rem] left-1/2 whitespace-nowrap text-[1.4rem] font-bold text-[#b0542e]`}>
          ding!
        </span>
      )}
      <svg key={`b${ding}`} viewBox="0 0 70 50" className={`w-[3.6rem] ${ding ? 'cafe-ring' : ''} group-hover:-rotate-6 transition-transform group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[var(--color-accent)]`}>
        <rect x="31" y="4" width="8" height="6" rx="2" fill="#dcd8cf" stroke={INK} strokeWidth="3" />
        <path d="M10 38 Q10 12 35 10 Q60 12 60 38z" fill="#e2c46a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M20 30 Q22 18 32 16" stroke="#fff3c4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="4" y="37" width="62" height="9" rx="3" fill="#2b2a26" />
      </svg>
    </button>
  );
}

function TipJar() {
  return (
    <a href={LINKS.email} className="group flex flex-col items-center text-center outline-none" aria-label="email me" title="email me">
      <span className="relative block h-[6.9rem] w-[5.2rem] overflow-hidden rounded-[0.6rem_0.6rem_1.1rem_1.1rem] border-4 border-[#2b2a26] bg-white/60 transition-transform group-hover:rotate-[-3deg] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[var(--color-accent)]">
        <span className="absolute -inset-x-1 -top-1 h-4 border-b-4 border-[#2b2a26] bg-[#dcd8cf]" />
        <span className="absolute bottom-1.5 left-2 h-4 w-8 rotate-[-12deg] border-2 border-[#2b2a26] bg-[#c8dcb0]" />
        <span className="absolute bottom-2.5 right-2 h-5 w-5 rounded-full border-2 border-[#2b2a26] bg-[#e2c46a]" />
        <span className={`${hand.className} absolute inset-x-1.5 top-[1.9rem] rotate-[-4deg] border-2 border-[#2b2a26] bg-[#fffdf8] py-0.5 text-[1.05rem] font-bold leading-none text-[var(--color-accent)]`}>
          <FaEnvelope className="mx-auto mb-0.5 text-[0.95rem]" />say hi
        </span>
      </span>
    </a>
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



/* ---------- back wall options ---------- */

const doodles = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='180' viewBox='0 0 220 180' fill='none' stroke='#23661a' stroke-opacity='0.38' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>
<g transform='translate(20 22) rotate(-12)'><path d='M0 30 q14 -30 28 0'/><path d='M14 30 v24'/><path d='M4 8 q10 -10 20 0 M8 14 q6 -6 12 0'/></g>
<g transform='translate(120 18) rotate(8)'><path d='M0 18 h34 l-4 26 h-26z'/><path d='M34 24 q10 2 0 12'/><path d='M10 10 q-3 -6 2 -10 M20 10 q-3 -6 2 -10'/></g>
<g transform='translate(70 100) rotate(-6)'><path d='M0 20 q20 -26 40 0 q-20 22 -40 0z'/><path d='M0 20 h40'/></g>
<g transform='translate(160 110) rotate(14)'><path d='M0 0 v40 M-8 10 q8 4 8 -6 M8 22 q-8 4 -8 -6 M-8 30 q8 4 8 -6'/></g>
<circle cx='40' cy='150' r='2.5'/><circle cx='196' cy='70' r='2.5'/><circle cx='100' cy='60' r='2'/>
</svg>`);

function Mug({ c, r }: { c: string; r: number }) {
  return (
    <svg viewBox="0 0 40 46" className="w-[2.6rem]" style={{ rotate: `${r}deg` }} aria-hidden="true">
      <path d="M20 0 v8" stroke={INK} strokeWidth="2.5" />
      <path d="M6 10 h26 v22 q0 10 -13 10 q-13 0 -13 -10z" fill={c} stroke={INK} strokeWidth="3" />
      <path d="M32 16 q8 0 8 7 q0 7 -8 7" fill="none" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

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

function Wall({ variant }: { variant: string }) {
  const band = 'absolute inset-x-0 bottom-[calc(20vh+1.4rem)]';
  if (variant === 'tiles') {
    return <div aria-hidden="true" className={`${band} h-[25vh]`} style={{ backgroundColor: '#eef0e4', backgroundImage: 'linear-gradient(#d9dccb 2px,transparent 2px),linear-gradient(90deg,#d9dccb 2px,transparent 2px)', backgroundSize: '4rem 2rem' }} />;
  }
  if (variant === 'pegboard') {
    return (
      <div aria-hidden="true" className={`${band} h-[27vh] border-t-[3px] border-[#2b2a26]`} style={{ backgroundColor: '#dcc29b', backgroundImage: 'radial-gradient(#9a7a52 2.2px, transparent 2.6px)', backgroundSize: '1.6rem 1.6rem' }}>
        <div className="absolute left-[30vw] top-[1.2rem] flex gap-3"><Mug c="#fffdf8" r={-4} /><Mug c="#c8dcb0" r={3} /><Mug c="#b0542e" r={-2} /></div>
        <div className="absolute right-[34vw] top-[1rem] flex gap-3"><Mug c="#e2c46a" r={4} /><Mug c="#fffdf8" r={-3} /></div>
        <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-x-0 -top-[0.2rem] h-[2.2rem] w-full">
          <path d="M0 4 Q100 30 200 4 Q300 30 400 4" fill="none" stroke={INK} strokeWidth="1.5" />
          {[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x, i) => {
            const y = 4 + 26 * Math.sin(((x % 200) / 200) * Math.PI) * 0.92;
            return <path key={x} d={`M${x - 7} ${y} l7 13 l7 -13z`} fill={['#8fae6b', '#fffdf8', '#b0542e', '#e2c46a'][i % 4]} stroke={INK} strokeWidth="1.2" />;
          })}
        </svg>
      </div>
    );
  }
  if (variant === 'stripes') {
    return (
      <>
        <div aria-hidden="true" className={`${band} h-[44vh]`} style={{ backgroundImage: 'repeating-linear-gradient(90deg,#f3ecdc 0 2.4rem,#dfe8cf 2.4rem 4.8rem)', maskImage: 'linear-gradient(transparent, #000 30%)' }} />
        <div aria-hidden="true" className={`${band} h-[0.9rem] translate-y-[-11vh] border-y-[3px] border-[#2b2a26] bg-[#b98a5c]`} />
        <div aria-hidden="true" className={`${band} h-[11vh] bg-[#8fae6b]`} style={{ backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 3.6rem,#6f8f5288 3.6rem 3.8rem)' }} />
        <Lamp x="35vw" h="18vh" />
        <Lamp x="44vw" h="12vh" />
      </>
    );
  }
  if (variant === 'corkboard') {
    const notes: [string, string, number, string][] = [
      ['best matcha in nj', '#fffdf8', -4, '60vw'],
      ['now hiring: you?', '#dfe8cf', 3, '70.5vw'],
      ['oat milk +$0', '#f4e3b5', -3, '81vw'],
      ['open mic thurs ♪', '#fffdf8', 4, '89vw'],
    ];
    return (
      <div aria-hidden="true" className={`${band} h-[33vh]`} style={{ backgroundColor: '#f1e7d4' }}>
        <div className="absolute left-[58vw] right-[3vw] top-[1rem] h-[9rem] rounded-[0.3rem] border-[6px] border-[#9a6d43] bg-[#c89c6c]" style={{ backgroundImage: 'radial-gradient(#a87a4d 1px, transparent 1.4px)', backgroundSize: '0.6rem 0.6rem' }} />
        {notes.map(([t, c, r, x]) => (
          <span key={t} className={`${hand.className} absolute top-[1.8rem] w-[8rem] px-2 py-2 text-center text-[1.15rem] leading-tight text-[#2b2a26] shadow-[0_3px_6px_#0002]`} style={{ left: x, background: c, rotate: `${r}deg` }}>
            <span className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#2b2a26] bg-[#b0542e]" />
            {t}
          </span>
        ))}
      </div>
    );
  }
  // wallpaper (default)
  return (
    <div
      aria-hidden="true"
      className={`${band} h-[46vh]`}
      style={{
        backgroundColor: '#eef2e3',
        backgroundImage: `url("data:image/svg+xml,${doodles}")`,
        backgroundSize: '13.75rem 11.25rem',
        maskImage: 'linear-gradient(transparent 8%, #000 55%)',
      }}
    />
  );
}

/* ---------- scene (lg+) ---------- */

export default function HeroCafe({ start }: { start: boolean }) {
  const rail = useRef<HTMLOListElement>(null);
  // TEMP: ?wall=… preview switch while Leah picks a backsplash
  const [wall, setWall] = useState('wallpaper');
  useEffect(() => {
    const w = new URLSearchParams(window.location.search).get('wall');
    if (w) setWall(w);
  }, []);

  useLayoutEffect(() => {
    if (!start || !rail.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-ticket]', {
        yPercent: -60,
        opacity: 0,
        duration: 0.55,
        ease: 'back.out(1.6)',
        stagger: 0.09,
        delay: 0.35,
        clearProps: 'transform,opacity',
      });
    }, rail);
    return () => ctx.revert();
  }, [start]);

  return (
    <div data-no-glow className="pointer-events-none absolute inset-0 z-[5] hidden lg:block">
      {/* order rail: work + school */}
      <div className="absolute left-[50vw] right-[5vw] top-[5.5vh]">
        <span aria-hidden="true" className="block h-3.5 rounded-[0.25rem] border-[3px] border-[#2b2a26] bg-[#dcd8cf]" />
        <ol ref={rail} aria-label="orders so far: work and school" className="pointer-events-auto -mt-1 flex justify-around gap-[1.2vw] px-[1vw]">
          {ORDERS.map((o, i) => ({ o, i })).filter(({ o }) => ON_RAIL.includes(o.name)).map(({ o, i }) => (
            <li
              key={o.name}
              data-ticket
              tabIndex={0}
              className="group relative w-[min(10vw,11rem)] origin-top outline-none"
              style={{ zIndex: i }}
            >
              <div style={{ rotate: `${TILT[i]}deg` }} className="origin-top bg-[#fffdf8] px-2.5 pb-3 pt-2 shadow-[0_5px_10px_rgba(60,45,20,0.18)] transition-transform duration-200 group-hover:translate-y-1.5 group-hover:rotate-[2deg] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[var(--color-accent)]">
                <div className="mb-1.5 flex justify-between border-b border-dashed border-[#cfc6b4] pb-1 font-mono text-[0.58rem] tracking-[0.14em] text-[#77726a]">
                  <span>#0{i + 1}</span><span>{o.year}</span>
                </div>
                <div className={`${hand.className} text-[1.35rem] font-bold leading-none`}>{o.name}</div>
                <div className="mt-1 font-mono text-[0.66rem] leading-snug text-[#77726a]">{o.detail}</div>
              </div>
            </li>
          ))}
          <li data-ticket className="relative w-[min(10.5vw,11.5rem)] origin-top" style={{ zIndex: 10 }}>
            <a href="#projects" style={{ rotate: '-2deg' }} className="block origin-top bg-[#fffdf8] px-2.5 pb-3 pt-2 shadow-[0_5px_10px_rgba(60,45,20,0.18)] outline-[2.5px] outline-dashed outline-[var(--color-accent)] -outline-offset-[6px]">
              <div className="mb-1.5 flex justify-between border-b border-dashed border-[#cfc6b4] pb-1 font-mono text-[0.58rem] tracking-[0.14em] text-[#77726a]">
                <span>#07</span><span>NEXT</span>
              </div>
              <div className={`${hand.className} text-[1.45rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
              <div className={`${hand.className} mt-1.5 text-[1.05rem] leading-tight text-[#b0542e]`}>this is where you come in</div>
            </a>
          </li>
        </ol>
      </div>

      <Wall variant={wall} />

      {/* things on the counter */}
      <div className="absolute bottom-[calc(20vh+1.4rem)] left-[max(2rem,6vw)] right-[3vw] flex items-end justify-between">
        <div className="pointer-events-auto flex items-end gap-[1.4vw]">
          <Radio />
          <TipJar />
        </div>
        <div className="w-[min(36vw,56vh)] translate-y-[2px]">
          <Machine />
        </div>
        <div className="pointer-events-auto flex items-end gap-[1.6vw]">
          <Bell />
          <PastryCase />
        </div>
      </div>

      {/* counter */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[20vh] h-[1.4rem] border-y-[3px] border-[#2b2a26] bg-[linear-gradient(#cfa676,#b98a5c)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[20vh] bg-[repeating-linear-gradient(90deg,#a87a4d_0_2.9rem,#9a6d43_2.9rem_3.1rem)]" />
    </div>
  );
}
