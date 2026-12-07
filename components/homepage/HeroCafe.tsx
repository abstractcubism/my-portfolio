'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef } from 'react';
import { Caveat } from 'next/font/google';
import gsap from 'gsap';
import { FaLinkedin, FaGithub, FaEnvelope, FaFileAlt } from 'react-icons/fa';

const hand = Caveat({ subsets: ['latin'], weight: ['600', '700'], display: 'swap' });

/**
 * "the leah café": the hero is a café counter. Work + school hang as order
 * tickets on the rail, the espresso machine sits on the counter, and the
 * pastry case / tip jar are the contact links. The scene shows at lg and up;
 * below lg the hero shows <CafeStrip /> instead.
 */

export type Order = { name: string; year: string; detail: string };

export const ORDERS: Order[] = [
  { name: 'voorhees cs academy', year: "'19–'23", detail: 'java, python, sql, ml' },
  { name: 'construction specialties', year: "'25–'26", detail: 'ai engineer intern: multi-agent itsm' },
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
      <rect x="182" y="86" width="156" height="44" rx="8" fill="#fffdf8" stroke={INK} strokeWidth="4" />
      <text x="260" y="118" textAnchor="middle" fontFamily="var(--font-display), serif" fontStyle="italic" fontWeight="700" fontSize="30" fill="#23661a">
        the leah
      </text>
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
  <svg viewBox="0 0 80 44" className="w-[4.2rem]" aria-hidden="true">
    <path d="M6 34 Q40 -10 74 34 Q60 28 52 36 Q40 22 28 36 Q20 28 6 34z" fill="#d9a35b" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M28 36 Q32 18 40 12 M52 36 Q48 18 40 12" stroke={INK} strokeWidth="2.5" fill="none" />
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

function Pastry({ href, name, icon, tilt, children }: { href: string; name: string; icon: React.ReactNode; tilt: number; children: React.ReactNode }) {
  const external = href.startsWith('http');
  const inner = (
    <>
      <span className="transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg]">{children}</span>
      <span
        className="flex items-center gap-1.5 whitespace-nowrap border-2 border-[#2b2a26] bg-[#fffdf8] px-2.5 py-1 leading-none shadow-[0_3px_0_#2b2a26] transition-transform group-hover:-translate-y-0.5 group-hover:bg-[#eef4e6] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[var(--color-accent)]"
        style={{ rotate: `${tilt}deg` }}
      >
        <span className="text-[1.05rem] text-[var(--color-accent)]">{icon}</span>
        <b className={`${hand.className} text-[1.4rem] text-[var(--color-accent)]`}>{name}</b>
      </span>
    </>
  );
  const cls = 'group flex flex-col items-center gap-1.5 outline-none';
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={name}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

function PastryCase() {
  return (
    <div className="relative h-[8.6rem] w-[min(25vw,24rem)] rounded-t-[1.1rem] rounded-b-[0.25rem] border-4 border-[#2b2a26] bg-[linear-gradient(180deg,#ffffffb0,#e9f1ea90)]">
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-2.5 h-[70%] w-10 -skew-x-12 bg-[linear-gradient(100deg,#fff0,#fff9,#fff0)]" />
      <div className="absolute inset-x-2 bottom-3 flex items-end justify-around">
        <Pastry href={LINKS.linkedin} name="linkedin" icon={<FaLinkedin />} tilt={-3}><Croissant /></Pastry>
        <Pastry href={LINKS.github} name="github" icon={<FaGithub />} tilt={2}><Cookie /></Pastry>
        <Pastry href="/resume" name="résumé" icon={<FaFileAlt />} tilt={-2}><Roll /></Pastry>
      </div>
    </div>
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
      <span className={`${hand.className} absolute -left-1 -top-[3rem] rotate-[-5deg] whitespace-nowrap text-[1.15rem] text-[#b0542e]`}>♪ dj y on shuffle</span>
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


/* ---------- scene (lg+) ---------- */

export default function HeroCafe({ start }: { start: boolean }) {
  const rail = useRef<HTMLOListElement>(null);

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
      <div className="absolute left-[42vw] right-[4vw] top-[5.5vh]">
        <span aria-hidden="true" className="block h-3.5 rounded-[0.25rem] border-[3px] border-[#2b2a26] bg-[#dcd8cf]" />
        <ol ref={rail} aria-label="orders so far: work and school" className="pointer-events-auto -mt-1 flex gap-[0.4vw] px-[0.4vw]">
          {ORDERS.map((o, i) => (
            <li
              key={o.name}
              data-ticket
              tabIndex={0}
              className="group relative min-w-0 flex-1 basis-0 origin-top outline-none"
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
          <li data-ticket className="relative min-w-0 flex-[1.1] basis-0 origin-top" style={{ zIndex: 10 }}>
            <a href="#projects" style={{ rotate: '-2deg' }} className="block origin-top bg-[#fffdf8] px-2.5 pb-3 pt-2 shadow-[0_5px_10px_rgba(60,45,20,0.18)] outline-[2.5px] outline-dashed outline-[var(--color-accent)] -outline-offset-[6px]">
              <div className="mb-1.5 flex justify-between border-b border-dashed border-[#cfc6b4] pb-1 font-mono text-[0.58rem] tracking-[0.14em] text-[#77726a]">
                <span>#07</span><span>NEXT</span>
              </div>
              <div className={`${hand.className} text-[1.45rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
              <div className={`${hand.className} mt-1.5 text-[1.05rem] leading-tight text-[#b0542e]`}>↙ this is where you come in</div>
            </a>
          </li>
        </ol>
      </div>

      {/* back wall tiles */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[calc(20vh+1.4rem)] h-[34vh]"
        style={{
          backgroundColor: '#eef0e4',
          backgroundImage: 'linear-gradient(#d9dccb 2px,transparent 2px),linear-gradient(90deg,#d9dccb 2px,transparent 2px)',
          backgroundSize: '4rem 2rem',
        }}
      />

      {/* things on the counter */}
      <div className="absolute bottom-[calc(20vh+1.4rem)] left-[max(2rem,6vw)] right-[3vw] flex items-end justify-between">
        <div className="pointer-events-auto flex items-end gap-[1.4vw]">
          <Radio />
          <TipJar />
        </div>
        <div className="w-[min(36vw,56vh)] translate-y-[2px]">
          <Machine />
        </div>
        <div className="pointer-events-auto">
          <PastryCase />
        </div>
      </div>

      {/* counter */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[20vh] h-[1.4rem] border-y-[3px] border-[#2b2a26] bg-[linear-gradient(#cfa676,#b98a5c)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[20vh] bg-[repeating-linear-gradient(90deg,#a87a4d_0_2.9rem,#9a6d43_2.9rem_3.1rem)]" />
    </div>
  );
}

/* ---------- below lg ---------- */

export function CafeStrip() {
  const plugs = [
    { href: LINKS.linkedin, label: 'linkedin', icon: <FaLinkedin /> },
    { href: LINKS.github, label: 'github', icon: <FaGithub /> },
    { href: LINKS.email, label: 'email', icon: <FaEnvelope /> },
    { href: '/resume', label: 'résumé', icon: <FaFileAlt /> },
  ];
  return (
    <div data-no-glow className="lg:hidden mt-9">
      <span className="font-mono text-[0.62rem] tracking-[0.22em] text-[#77726a]">ORDERS SO FAR</span>
      <ol className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="work and school">
        {ORDERS.slice(2).map((o, i) => (
          <li key={o.name} className="bg-[#fffdf8] px-3 pb-2.5 pt-2 shadow-[0_4px_10px_rgba(60,45,20,0.14)]" style={{ rotate: `${TILT[i] / 2}deg` }}>
            <div className="flex justify-between font-mono text-[0.58rem] tracking-[0.12em] text-[#77726a]"><span>#0{i + 3}</span><span>{o.year}</span></div>
            <div className={`${hand.className} text-[1.3rem] font-bold leading-none`}>{o.name}</div>
          </li>
        ))}
        <li className="bg-[#fffdf8] px-3 pb-2.5 pt-2 outline-2 outline-dashed outline-[var(--color-accent)] -outline-offset-4" style={{ rotate: '-1deg' }}>
          <div className="font-mono text-[0.58rem] tracking-[0.12em] text-[#77726a]">#07 · NEXT</div>
          <div className={`${hand.className} text-[1.3rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
        </li>
      </ol>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {plugs.map((p, i) => (
          <a
            key={p.label}
            href={p.href}
            {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`${hand.className} inline-flex items-center gap-1.5 border-2 border-[#2b2a26] bg-[#fffdf8] px-3 pb-0.5 text-[1.2rem] font-bold text-[var(--color-accent)] shadow-[0_3px_0_#2b2a26]`}
            style={{ rotate: `${[-2, 2, -1, 1][i]}deg` }}
          >
            <span className="text-[0.95rem]">{p.icon}</span>{p.label}
          </a>
        ))}
      </div>
    </div>
  );
}
