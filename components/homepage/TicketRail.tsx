'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { hand } from './handFont';

/**
 * Close-up of the café order rail: every job and school, oldest first.
 * The parent pans the track sideways on scroll; this file is only markup.
 */

type Ticket = {
  years: string;
  org: string;
  role: string;
  notes: string[];
  school?: boolean;
  now?: boolean;
  photo?: { src: string; w: number; h: number; caption: string };
  sticker?: string;
};

export const TICKETS: Ticket[] = [
  {
    years: "'19–'23",
    org: 'voorhees cs academy',
    role: 'Computer Science & Applied Engineering Academy, Voorhees HS',
    notes: ['four years of CS and engineering coursework'],
    school: true,
  },
  {
    years: "'21–'25",
    org: 'kuay tiew noodles',
    role: 'Manager',
    notes: ['supervised 10+ staff, kept a 4.6 Google rating', 'designed the menus in InDesign + Illustrator'],
    sticker: '/stickers/adobesticker.png',
  },
  {
    years: "'23–'24",
    org: 'voorhees high school',
    role: 'IT Intern',
    notes: ['reimaged and refurbished 1,000+ laptops/desktops', 'repaired screens, batteries, keyboards'],
  },
  {
    years: "'23–'27",
    org: 'rutgers',
    role: 'B.S. Business Analytics & IT + Computer Science',
    notes: ['graduating May 2027'],
    school: true,
    now: true,
  },
  {
    years: "'24–",
    org: 'rutgers oit',
    role: 'Head Supervisor / IT Support Specialist',
    notes: ['lead help desk operations, 200+ consultants', 'handle outages solo on late shifts'],
    now: true,
    sticker: '/stickers/recieptsticker.png',
    photo: { src: '/oitTeam.jpg', w: 1100, h: 643, caption: 'the help desk crew' },
  },
  {
    years: "'25",
    org: 'construction specialties',
    role: 'AI Engineer Intern',
    notes: ['data analytics assistant in Azure AI Foundry + Fabric', 'HR LLM in Python + Flask'],
  },
  {
    years: "'25–'26",
    org: 'construction specialties',
    role: 'AI Technician Co-Op',
    notes: ['multi-agent ITSM solution', 'MCP server for Outlook Calendar + Fabric tables'],
  },
  {
    years: "'26–",
    org: 'taxflow',
    role: 'Full Stack Developer (freelance)',
    notes: ['React rebuild wired to Supabase, Stripe, Clerk', 'document-identification LLM with confidence scores'],
    now: true,
    sticker: '/stickers/matchasticker.png',
  },
  {
    years: "'26",
    org: "macy's",
    role: 'Technology Intern, MTECH',
    notes: ['AI and data analytics team'],
    photo: { src: '/macys.jpg', w: 1200, h: 1600, caption: 'mtech!' },
  },
];

const TILT = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2, -1];
const num = (i: number) => `#${String(i + 1).padStart(2, '0')}`;

/** a push pin stuck in the cork */
export function Pin({ color = '#d9534f', className = '' }: { color?: string; className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute z-40 block h-[1.15rem] w-[1.15rem] ${className}`}>
      {/* shadow cast on the board */}
      <span className="absolute left-[0.35rem] top-[0.45rem] h-[1rem] w-[1rem] rounded-full bg-[rgba(50,30,10,0.35)] blur-[2px]" />
      <span
        className="absolute inset-0 rounded-full"
        style={{ background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0 0.12rem, ${color} 0.3rem, color-mix(in oklab, ${color} 70%, black) 100%)` }}
      />
    </span>
  );
}

function Header() {
  return (
    <div className="relative z-30 pl-[6vw] pt-[5vh]">
      <h2
        className="inline-block rotate-[-1.5deg] bg-[#fbfaf3] px-5 pb-2 pt-1 leading-none text-[#2b2a26] shadow-[0_6px_14px_rgba(60,35,10,0.3)]"
        style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)', letterSpacing: '-0.01em' }}
      >
        experience &amp; education
      </h2>
      <Pin color="#4f8a3c" className="left-[calc(6vw+0.6rem)] top-[calc(5vh-0.4rem)]" />
    </div>
  );
}

function Footer() {
  return (
    <div className="pointer-events-none absolute bottom-[5vh] left-0 right-0 z-30 flex items-end justify-between px-[6vw]">
      <span className={`${hand.className} rotate-[-2deg] bg-[#fbfaf3]/90 px-3 py-0.5 text-[1.5rem] text-[#2b2a26] shadow-[0_3px_8px_rgba(60,35,10,0.25)] motion-reduce:hidden`}>
        keep scrolling →
      </span>
      <div className="relative">
        <Pin color="#d9534f" className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
        <Link
          href="/about"
          className={`${hand.className} pointer-events-auto block rotate-[2deg] bg-[#fbfaf3] px-6 pb-2 pt-3 text-[1.9rem] font-bold leading-none text-[#2b2a26] shadow-[0_8px_16px_rgba(60,35,10,0.35)] transition-transform hover:rotate-0 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]`}
        >
          more about me →
        </Link>
      </div>
    </div>
  );
}

/* ── tickets: chrome rail + thermal receipts dressed up with tape, stickers and doodles ── */

const BEARING = { background: 'radial-gradient(circle at 35% 30%, #fff, #b9bbb7 45%, #5d605c)' };
const ZIGZAG = 'conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/1.1rem 100%';
const TAPE = ['#f3c9c1', '#cfe3b8', '#f6e2a6', '#c9dcef'];
const DOODLE = ['♡', '✿', '☆', '♡', '✧', '☺', '✿', '☆', '♡'];

function Tape({ i }: { i: number }) {
  const left = i % 2 === 0;
  return (
    <span
      aria-hidden
      className="absolute top-3 z-10 h-7 w-24 opacity-85"
      style={{
        [left ? 'left' : 'right']: '-1.6rem',
        rotate: `${left ? -32 : 30}deg`,
        background: `repeating-linear-gradient(90deg, ${TAPE[i % 4]} 0 0.5rem, color-mix(in oklab, ${TAPE[i % 4]} 80%, white) 0.5rem 1rem)`,
      }}
    />
  );
}

function Receipt({ t, i }: { t: Ticket; i: number }) {
  return (
    <div data-ticket-card className="relative origin-top will-change-transform" style={{ rotate: `${TILT[i] * 0.4}deg` }}>
      <div
        style={{ WebkitMask: ZIGZAG, mask: ZIGZAG, paddingBottom: `${2.2 + (i % 3) * 1.4}rem` }}
        className="relative bg-[#fbfaf3] px-6 pt-8 font-mono text-[#2b2a26] shadow-[inset_0_-40px_40px_-40px_rgba(0,0,0,0.06)]"
      >
        <div className="flex justify-between text-[0.8rem] tracking-[0.18em] text-[#6b6860]">
          <span>ORDER {num(i)}</span>
          <span>{t.years}</span>
        </div>
        <div className="my-2 border-t-2 border-dotted border-[#9a968c]" />
        <div className={`${hand.className} text-[clamp(2.4rem,3.2vw,3.2rem)] font-bold leading-[0.95] ${t.school ? 'text-[#3d6b2f]' : ''}`}>{t.org}</div>
        <div className="mt-2 text-[0.85rem] uppercase leading-snug tracking-wide">1 × {t.role}</div>
        <ul className="mt-4 space-y-1 text-[0.85rem] leading-snug text-[#4a4842]">
          {t.notes.map((n) => (
            <li key={n}>+ {n}</li>
          ))}
        </ul>
        <div className="mt-4 border-t-2 border-dotted border-[#9a968c] pt-2 text-center text-[0.7rem] tracking-[0.3em] text-[#8a867c]">
          {t.school ? '— SCHOOL —' : '— THANK YOU —'} <span className={`${hand.className} text-[1.1rem] tracking-normal text-[#d9776b]`}>{DOODLE[i]}</span>
        </div>
        {i === 2 && <span aria-hidden className="pointer-events-none absolute bottom-10 right-5 h-20 w-20 rounded-full border-[5px] border-[#8d5a2b]/15" />}
      </div>
      {t.photo && <WorkPhoto p={t.photo} i={i} />}
      {i % 3 !== 1 && <Tape i={i} />}
      {t.sticker && (
        <Image src={t.sticker} alt="" width={110} height={110} className="absolute -bottom-5 -right-6 z-10 h-[5.5rem] w-[5.5rem] rotate-[12deg] object-contain" />
      )}
    </div>
  );
}

/* ── photos (mock): work photos clip onto their tickets; event photos get their own spot ── */

function Clip({ className = '' }: { className?: string }) {
  // a little black binder clip
  return (
    <span aria-hidden className={`absolute z-20 block ${className}`}>
      <span className="block h-[1.1rem] w-[2.6rem] rounded-[0.2rem] bg-[#26241f] shadow-[0_3px_5px_rgba(0,0,0,0.35)]" />
      <span className="absolute -top-[0.9rem] left-[0.35rem] h-[1.1rem] w-[1.9rem] rounded-t-full border-[0.18rem] border-b-0 border-[#b9bbb7]" />
    </span>
  );
}

function WorkPhoto({ p, i }: { p: NonNullable<Ticket['photo']>; i: number }) {
  return (
    <div className="relative z-20 mx-auto -mt-3 w-[64%] transition-transform duration-300 hover:z-50 hover:rotate-0 hover:scale-[1.6]" style={{ rotate: `${i % 2 ? 4 : -4}deg` }}>
      <Clip className="left-1/2 -top-2 -translate-x-1/2" />
      <div className="bg-white p-2 pb-1 shadow-[0_8px_16px_rgba(60,35,10,0.35)]">
        <Image src={p.src} alt={p.caption} width={p.w} height={p.h} sizes="16rem" className="aspect-[4/3] w-full object-cover" />
        <div className={`${hand.className} pt-1 text-center text-[1.35rem] leading-none text-[#2b2a26]`}>{p.caption}</div>
      </div>
    </div>
  );
}

type EventPhoto = { src: string; w: number; h: number; caption: string; date: string; pos?: string };
const EVENTS: EventPhoto[] = [
  { src: '/microsoftAI.jpg', w: 2048, h: 1536, caption: 'microsoft', date: "'25", pos: '62% 50%' },
  { src: '/google.jpg', w: 960, h: 1280, caption: 'google', date: "'25", pos: '50% 45%' },
  { src: '/bloomberg.jpg', w: 2000, h: 1333, caption: 'bloomberg', date: "'25", pos: '35% 40%' },
  { src: '/startup2025.jpg', w: 3600, h: 2399, caption: "startup '25", date: "'25" },
  { src: '/microsoftRSVP.jpg', w: 4032, h: 3024, caption: 'the microsoft crew', date: "'25", pos: '50% 60%' },
  { src: '/startup2025CloseUp.jpg', w: 3600, h: 2400, caption: 'new friends', date: "'25", pos: '50% 30%' },
];

const HOVER = 'transition-transform duration-300 hover:z-50 hover:rotate-0 hover:scale-[1.35]';

/* option 1: photo booth strips hanging off the rail */
function BoothStrips() {
  const strips = [EVENTS.slice(0, 3), EVENTS.slice(3, 6)];
  return (
    <li className="relative flex w-[clamp(19rem,27vw,27rem)] shrink-0 justify-center gap-6">
      {strips.map((strip, s) => (
        <div key={s} className={`relative origin-top ${s ? 'mt-10' : ''}`} style={{ rotate: `${s ? 3 : -2.5}deg` }}>
          <span aria-hidden className="absolute left-1/2 top-0 z-30 h-6 w-6 -translate-x-1/2 rounded-full shadow-[0_3px_4px_rgba(0,0,0,0.4)]" style={BEARING} />
          <Clip className="left-1/2 top-3 -translate-x-1/2" />
          <div className={`mt-5 w-[clamp(8rem,11vw,10.5rem)] bg-[#fbfaf3] p-2 shadow-[0_10px_18px_rgba(60,35,10,0.35)] ${HOVER}`}>
            {strip.map((e) => (
              <Image key={e.src} src={e.src} alt={e.caption} width={e.w} height={e.h} sizes="11rem" className="mb-2 aspect-[5/4] w-full object-cover" style={{ objectPosition: e.pos }} />
            ))}
            <div className={`${hand.className} text-center text-[1.3rem] leading-none text-[#2b2a26]`}>{s ? 'startup 2025 ✿' : 'out & about ♡'}</div>
          </div>
        </div>
      ))}
    </li>
  );
}

/* option 2: a "regulars" wall of polaroids pinned straight to the cork */
function RegularsWall() {
  const spots = [
    { l: '0%', t: '4.5rem', r: -5 },
    { l: '30%', t: '2.2rem', r: 4 },
    { l: '62%', t: '5rem', r: -2 },
    { l: '6%', t: '19rem', r: 3 },
    { l: '38%', t: '17.5rem', r: -4 },
    { l: '68%', t: '20rem', r: 5 },
  ];
  return (
    <li className="relative h-[34rem] w-[clamp(28rem,40vw,40rem)] shrink-0">
      <div className="absolute left-[34%] top-[-0.2rem] z-30">
        <Pin color="#4a7fc1" className="left-1/2 top-[-0.4rem] -translate-x-1/2" />
        <span className={`${hand.className} block rotate-[-3deg] bg-[#fbfaf3] px-4 py-1 text-[1.9rem] font-bold leading-none text-[#2b2a26] shadow-[0_5px_10px_rgba(60,35,10,0.3)]`}>out &amp; about ♡</span>
      </div>
      {EVENTS.map((e, i) => (
        <div key={e.src} className={`absolute w-[31%] ${HOVER}`} style={{ left: spots[i].l, top: spots[i].t, rotate: `${spots[i].r}deg` }}>
          <Pin color={['#d9534f', '#e0b43a', '#4f8a3c', '#4a7fc1', '#d9534f', '#e0b43a'][i]} className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
          <div className="bg-white p-2 pb-1 shadow-[0_8px_16px_rgba(60,35,10,0.35)]">
            <Image src={e.src} alt={e.caption} width={e.w} height={e.h} sizes="13rem" className="aspect-square w-full object-cover" style={{ objectPosition: e.pos }} />
            <div className={`${hand.className} py-1 text-center text-[1.3rem] leading-none text-[#2b2a26]`}>{e.caption}</div>
          </div>
        </div>
      ))}
    </li>
  );
}

/* option 3: community-board flyers, one per event, with tear-off tabs */
function Flyers() {
  const flyers = [
    { e: EVENTS[0], title: 'microsoft', sub: 'ai tour · nyc', band: '#4a7fc1', r: -3, t: '3rem' },
    { e: EVENTS[1], title: 'google', sub: 'office visit', band: '#e0b43a', r: 2.5, t: '5.5rem' },
    { e: EVENTS[2], title: 'bloomberg', sub: 'tech event', band: '#d9534f', r: -1.5, t: '2.5rem' },
    { e: EVENTS[3], title: 'startup 2025', sub: 'conference', band: '#4f8a3c', r: 3, t: '6rem' },
  ];
  return (
    <li className="relative flex w-max shrink-0 gap-5">
      {flyers.map(({ e, title, sub, band, r, t }, i) => (
        <div key={title} className={`relative w-[clamp(11rem,14vw,13.5rem)] ${HOVER}`} style={{ marginTop: t, rotate: `${r}deg` }}>
          <Pin color={band} className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
          <div className="bg-[#fbfaf3] shadow-[0_8px_16px_rgba(60,35,10,0.35)]">
            <div className="h-2" style={{ background: band }} />
            <div className="px-3 pt-2 text-[#2b2a26]">
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }} className="text-[1.65rem] leading-none">{title}</div>
              <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#6b6860]">{sub} · {e.date}</div>
              <Image src={e.src} alt={title} width={e.w} height={e.h} sizes="13rem" className="mt-2 aspect-[4/3] w-full object-cover" style={{ objectPosition: e.pos }} />
              <div className={`${hand.className} py-1 text-center text-[1.15rem] leading-none text-[#b0542e]`}>{i % 2 ? 'i was here ☆' : 'leah was here ♡'}</div>
            </div>
            <div className="flex border-t border-dashed border-[#9a968c]">
              {Array.from({ length: 6 }).map((_, k) => (
                <span key={k} className={`h-10 flex-1 border-r border-dashed border-[#9a968c] last:border-r-0 ${k === 2 ? 'opacity-0' : ''}`}>
                  <span className="block origin-center translate-y-4 rotate-90 whitespace-nowrap font-mono text-[0.45rem] tracking-wider text-[#8a867c]">say hi</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </li>
  );
}

/* ── corkboard: cork speckle inside a wooden frame ── */
const CORK_GRAIN = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260">
    <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="4" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 0.36  0 0 0 0 0.22  0 0 0 0 0.09  0 0 0 -1.6 1.05"/></filter>
    <rect width="100%" height="100%" filter="url(#g)"/>
  </svg>`
);
const CORK_FLECK = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340">
    <filter id="f"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="9" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 0.86  0 0 0 0 0.66  0 0 0 0 0.42  0 0 0 1.6 -0.85"/></filter>
    <rect width="100%" height="100%" filter="url(#f)"/>
  </svg>`
);
const CORK = {
  backgroundColor: '#b98551',
  backgroundImage: `url("data:image/svg+xml,${CORK_GRAIN}"), url("data:image/svg+xml,${CORK_FLECK}"), radial-gradient(ellipse 80% 70% at 50% 40%, rgba(255,220,170,0.22), transparent 75%)`,
  backgroundSize: '260px 260px, 340px 340px, 100% 100%',
  boxShadow: 'inset 0 0 0 0.9rem #6b4f3a, inset 0 0 0 1.05rem #4f3a2a, inset 0 0 3rem rgba(60,35,10,0.45)',
} as const;

export default function TicketRail({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  const [ev, setEv] = useState<string | null>(null);
  useEffect(() => setEv(new URLSearchParams(window.location.search).get('events')), []);
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden motion-reduce:overflow-x-auto" style={CORK}>
      <Header />
      <Footer />
      {/* loose pins stuck in the cork: part of the board, so they stay put while the rail pans (and sit behind the tickets) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <Pin color="#e0b43a" className="bottom-[24vh] left-[31%]" />
        <Pin color="#4a7fc1" className="bottom-[17vh] left-[52%]" />
        <Pin color="#4f8a3c" className="bottom-[27vh] left-[74%]" />
        <Pin color="#d9534f" className="bottom-[13vh] left-[18%]" />
      </div>
      <div ref={trackRef} data-rail-track className="relative mt-[3vh] flex w-max flex-col will-change-transform">
        <span
          aria-hidden="true"
          className="relative z-20 block h-7 rounded-full shadow-[0_10px_18px_rgba(60,35,10,0.35)]"
          style={{ background: 'linear-gradient(180deg,#fbfbf8 0%,#c9cbc7 30%,#6f726e 55%,#a5a8a3 75%,#e6e7e3 100%)' }}
        />
        <ol aria-label="timeline: work and school" className="relative -mt-3 flex items-start gap-[2.5vw] px-[6vw]">
          {TICKETS.map((t, i) => (
            <li key={i} className="relative w-[clamp(17rem,25vw,25rem)] shrink-0">
              <span aria-hidden className="absolute left-1/2 top-0 z-30 h-6 w-6 -translate-x-1/2 rounded-full shadow-[0_3px_4px_rgba(0,0,0,0.4)]" style={BEARING} />
              <Receipt t={t} i={i} />
            </li>
          ))}
          {ev === 'booth' && <BoothStrips />}
          {ev === 'wall' && <RegularsWall />}
          {ev === 'flyers' && <Flyers />}
          <li className="relative w-[clamp(17rem,25vw,25rem)] shrink-0">
            <span aria-hidden className="absolute left-1/2 top-0 z-30 h-6 w-6 -translate-x-1/2 rounded-full" style={BEARING} />
            <div data-ticket-card className="relative origin-top will-change-transform" style={{ rotate: '-1deg' }}>
              <div className="bg-[#fbfaf3] px-6 pb-8 pt-8 font-mono text-[#2b2a26] outline-[3px] outline-dashed outline-[var(--color-accent)] -outline-offset-[10px]">
                <div className="text-[0.8rem] tracking-[0.18em] text-[#6b6860]">ORDER {num(TICKETS.length)} · NEXT UP</div>
                <div className={`${hand.className} mt-3 text-[3.3rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
                <div className={`${hand.className} mt-3 text-[1.8rem] leading-tight text-[#b0542e]`}>↙ this is where you come in</div>
              </div>
              <Tape i={1} />
              <Image src="/stickers/profilesticker.png" alt="" width={130} height={130} className="absolute -bottom-8 -right-8 h-28 w-28 rotate-[-8deg] object-contain" />
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
