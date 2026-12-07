'use client';

import Image from 'next/image';
import { hand } from './handFont';

/**
 * Close-up of the café order rail: every job and school, oldest first.
 * The parent pans the track sideways on scroll; this file is only markup.
 * MOCK: three looks, picked with ?rail=a|b|c while Leah chooses.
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

export type Look = 'a' | 'b' | 'c';

function Label({ light }: { light?: boolean }) {
  return (
    <div className="pointer-events-none absolute bottom-[5vh] left-0 right-0 z-30 px-6 motion-reduce:hidden">
      <div className="mx-auto flex max-w-5xl items-baseline justify-between md:max-w-6xl md:px-6">
        <h2
          className={`leading-none ${light ? 'text-[#f3efe2]' : 'text-[#2b2a26]'}`}
          style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.01em' }}
        >
          experience &amp; education
        </h2>
        <span className={`font-mono text-xs tracking-[0.2em] ${light ? 'text-[#f3efe2]/60' : 'text-[#5f5a50]'}`}>keep scrolling →</span>
      </div>
    </div>
  );
}

/* ───────────── A: the pass. Steel wall, chrome rail, heat lamps, thermal tickets ───────────── */

function Stamp({ children, color, rot }: { children: React.ReactNode; color: string; rot: number }) {
  return (
    <span
      className="pointer-events-none absolute right-4 top-16 rounded-[0.3rem] border-[3px] px-2 py-0.5 font-mono text-[0.95rem] font-bold tracking-[0.2em] opacity-80 mix-blend-multiply"
      style={{ color, borderColor: color, rotate: `${rot}deg` }}
    >
      {children}
    </span>
  );
}

const BEARING = { background: 'radial-gradient(circle at 35% 30%, #fff, #b9bbb7 45%, #5d605c)' };
const ZIGZAG = 'conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/1.1rem 100%';

function LookPass({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        backgroundColor: '#222423',
        backgroundImage:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 4px), linear-gradient(180deg, #2c2f2d 0%, #1b1d1c 100%)',
      }}
    >
      <Label light />
      <div
        ref={trackRef}
        data-rail-track
        className="relative flex h-full w-max flex-col pt-[10vh] will-change-transform"
        style={{
          // heat lamps over the pass, they pan with the rail
          backgroundImage: 'radial-gradient(ellipse 15rem 26rem at 50% 0, rgba(255,176,90,0.28), transparent 70%)',
          backgroundSize: 'clamp(19rem,27vw,27rem) 100%',
          backgroundPosition: '6vw 0',
          backgroundRepeat: 'repeat-x',
        }}
      >
        <span
          aria-hidden="true"
          className="relative z-20 block h-7 rounded-full shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
          style={{ background: 'linear-gradient(180deg,#fbfbf8 0%,#c9cbc7 30%,#6f726e 55%,#a5a8a3 75%,#e6e7e3 100%)' }}
        />
        <ol aria-label="timeline: work and school" className="-mt-3 flex items-start gap-[2vw] px-[6vw]">
          {TICKETS.map((t, i) => (
            <li key={i} className="relative w-[clamp(17rem,25vw,25rem)] shrink-0">
              <span aria-hidden className="absolute left-1/2 top-0 z-30 h-6 w-6 -translate-x-1/2 rounded-full shadow-[0_3px_4px_rgba(0,0,0,0.5)]" style={BEARING} />
              <div
                style={{ rotate: `${TILT[i] * 0.4}deg`, WebkitMask: ZIGZAG, mask: ZIGZAG, paddingBottom: `${2.2 + (i % 3) * 1.6}rem` }}
                data-ticket-card className="relative origin-top bg-[#fbfaf3] px-6 pt-8 font-mono text-[#2b2a26]"
              >
                <div className="flex justify-between text-[0.8rem] tracking-[0.18em] text-[#6b6860]">
                  <span>ORDER {num(i)}</span>
                  <span>{t.years}</span>
                </div>
                <div className="my-2 border-t-2 border-dotted border-[#9a968c]" />
                <div className={`${hand.className} text-[clamp(2.4rem,3.2vw,3.2rem)] font-bold leading-[0.95]`}>{t.org}</div>
                <div className="mt-2 text-[0.88rem] uppercase leading-snug tracking-wide">1 × {t.role}</div>
                <ul className="mt-4 space-y-1 text-[0.85rem] leading-snug text-[#4a4842]">
                  {t.notes.map((n) => (
                    <li key={n}>+ {n}</li>
                  ))}
                </ul>
                <div className="mt-4 border-t-2 border-dotted border-[#9a968c] pt-2 text-center text-[0.7rem] tracking-[0.3em] text-[#8a867c]">
                  {t.school ? '— SCHOOL —' : '— THANK YOU —'}
                </div>
                {t.now ? <Stamp color="#3d7a35" rot={-12}>ON THE LINE</Stamp> : <Stamp color="#b0542e" rot={8}>SERVED</Stamp>}
              </div>
            </li>
          ))}
          <li className="relative w-[clamp(17rem,25vw,25rem)] shrink-0">
            <span aria-hidden className="absolute left-1/2 top-0 z-30 h-6 w-6 -translate-x-1/2 rounded-full" style={BEARING} />
            <div data-ticket-card className="mt-3 origin-top border-[3px] border-dashed border-[#a8d08d] px-6 pb-8 pt-8 text-[#f3efe2]">
              <div className="font-mono text-[0.8rem] tracking-[0.18em] text-[#a8d08d]">ORDER {num(TICKETS.length)} · NEXT UP</div>
              <div className={`${hand.className} mt-3 text-[3.2rem] font-bold leading-none text-[#a8d08d]`}>your team</div>
              <div className={`${hand.className} mt-3 text-[1.7rem] leading-tight`}>↙ this is where you come in</div>
              <a href="/about" className="mt-5 inline-block border-2 border-[#f3efe2] px-3 py-1 font-mono text-[0.75rem] hover:bg-[#f3efe2] hover:text-[#222]">full story →</a>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}

/* ───────────── B: matcha wall. Painted sage plaster, oak rail, brass clips, mixed papers, her stickers ───────────── */

const PAPERS = ['#fffdf8', '#e8d6b5', '#fffdf8', '#e9f0dc', '#f6e3e0', '#fffdf8', '#e8d6b5', '#fffdf8', '#f6e3e0'];
const BRASS = { background: 'linear-gradient(180deg,#f2d488,#b98a2e 60%,#8a6417)' };

function LookMatcha({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        backgroundColor: '#a3b68e',
        backgroundImage:
          'radial-gradient(ellipse 60% 50% at 20% 25%, rgba(255,255,255,0.18), transparent 60%), radial-gradient(ellipse 50% 60% at 85% 80%, rgba(40,60,30,0.2), transparent 60%), repeating-linear-gradient(115deg, rgba(255,255,255,0.035) 0 3px, transparent 3px 9px), repeating-linear-gradient(25deg, rgba(0,0,0,0.03) 0 2px, transparent 2px 11px)',
      }}
    >
      <Label />
      <div ref={trackRef} data-rail-track className="relative flex h-full w-max flex-col pt-[11vh] will-change-transform">
        <span
          aria-hidden="true"
          className="relative z-20 block h-8 rounded-[0.3rem] shadow-[0_8px_14px_rgba(40,30,15,0.35)]"
          style={{ background: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 23px), linear-gradient(180deg,#d9a86c 0%,#b47c43 55%,#8d5a2b 100%)' }}
        />
        <ol aria-label="timeline: work and school" className="-mt-2 flex items-start gap-[3vw] px-[6vw]">
          {TICKETS.map((t, i) => (
            <li key={i} className="relative w-[clamp(17rem,24vw,24rem)] shrink-0" style={{ marginTop: `${(i % 3) * 0.6}rem` }}>
              <span aria-hidden className="absolute left-1/2 top-[-0.6rem] z-30 h-9 w-14 -translate-x-1/2 rounded-b-[0.2rem] rounded-t-[0.5rem] shadow-[0_3px_5px_rgba(0,0,0,0.35)]" style={BRASS} />
              <div
                data-ticket-card
                style={{ rotate: `${TILT[i]}deg`, backgroundColor: PAPERS[i] }}
                className="relative origin-top px-7 pb-8 pt-9 text-[#2b2a26] shadow-[0_14px_24px_rgba(40,50,25,0.3)]"
              >
                {i % 4 === 2 && <span aria-hidden className="absolute -right-3 top-6 h-6 w-20 rotate-[38deg] bg-[#f3c9c1]/80" />}
                <div className="flex justify-between font-mono text-[0.8rem] tracking-[0.14em] text-[#77726a]">
                  <span>{num(i)}{t.school ? ' · school' : ''}</span>
                  <span>{t.years}</span>
                </div>
                <div className={`${hand.className} mt-3 text-[clamp(2.5rem,3.3vw,3.3rem)] font-bold leading-[0.95] ${t.school ? 'text-[#3d6b2f]' : ''}`}>{t.org}</div>
                <div className="mt-2 font-mono text-[0.9rem] leading-snug text-[#5f5a50]">{t.role}</div>
                <ul className="mt-4 space-y-1.5">
                  {t.notes.map((n) => (
                    <li key={n} className={`${hand.className} text-[1.55rem] leading-tight`}>– {n}</li>
                  ))}
                </ul>
                {i === 2 && <span aria-hidden className="pointer-events-none absolute bottom-3 right-4 h-20 w-20 rounded-full border-[5px] border-[#8d5a2b]/20" />}
                {t.sticker && (
                  <Image src={t.sticker} alt="" width={96} height={96} className="absolute -bottom-6 -right-6 h-20 w-20 rotate-[12deg] object-contain drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
                )}
              </div>
            </li>
          ))}
          <li className="relative w-[clamp(17rem,24vw,24rem)] shrink-0">
            <span aria-hidden className="absolute left-1/2 top-[-0.6rem] z-30 h-9 w-14 -translate-x-1/2 rounded-b-[0.2rem] rounded-t-[0.5rem]" style={BRASS} />
            <div data-ticket-card style={{ rotate: '-2deg' }} className="relative origin-top bg-[#fffdf8] px-7 pb-8 pt-9 shadow-[0_14px_24px_rgba(40,50,25,0.3)] outline-[3px] outline-dashed outline-[var(--color-accent)] -outline-offset-[10px]">
              <div className="font-mono text-[0.8rem] tracking-[0.14em] text-[#77726a]">{num(TICKETS.length)} · next</div>
              <div className={`${hand.className} mt-3 text-[3.4rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
              <div className={`${hand.className} mt-3 text-[1.8rem] leading-tight text-[#b0542e]`}>↙ this is where you come in</div>
              <Image src="/stickers/profilesticker.png" alt="" width={120} height={120} className="absolute -bottom-8 -right-8 h-24 w-24 rotate-[-8deg] object-contain drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]" />
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}

/* ───────────── C: clothesline. Twine, wooden pegs, tickets + photos hanging at different heights ───────────── */

function Peg() {
  return (
    <span aria-hidden className="absolute left-1/2 top-[-1.6rem] z-30 h-12 w-4 -translate-x-1/2 rounded-[0.2rem] shadow-[1px_3px_3px_rgba(0,0,0,0.3)]" style={{ background: 'linear-gradient(90deg,#c99b62,#e3bd88 50%,#b8864c)' }}>
      <span className="absolute left-0 right-0 top-[45%] h-1.5 bg-[#8a6a42]" />
    </span>
  );
}

type LineItem = { kind: 'ticket'; t: Ticket; i: number } | { kind: 'photo'; p: NonNullable<Ticket['photo']>; i: number };

function LookLine({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  const items: LineItem[] = [];
  TICKETS.forEach((t, i) => {
    items.push({ kind: 'ticket', t, i });
    if (t.photo) items.push({ kind: 'photo', p: t.photo, i });
  });
  const n = items.length + 2;
  return (
    <div
      className="relative h-full w-full overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        backgroundColor: '#efe4cf',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,250,238,0.9), transparent 70%), repeating-linear-gradient(0deg, rgba(120,90,50,0.05) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(120,90,50,0.04) 0 1px, transparent 1px 5px)',
      }}
    >
      <Label />
      <div ref={trackRef} data-rail-track className="relative h-full w-max pt-[14vh] will-change-transform">
        {/* twine: scallops between pegs */}
        <svg aria-hidden className="absolute left-0 top-[14vh] z-20 h-10 w-full overflow-visible" preserveAspectRatio="none" viewBox={`0 0 ${n} 1`}>
          <path
            d={`M0 0 ${Array.from({ length: n }, (_, k) => `Q ${k + 0.5} 0.9 ${k + 1} 0`).join(' ')}`}
            fill="none"
            stroke="#8a6a42"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol aria-label="timeline: work and school" className="flex items-start gap-[2.5vw] px-[6vw]">
          {items.map((it, k) =>
            it.kind === 'ticket' ? (
              <li key={`t${k}`} className="relative w-[clamp(16rem,22vw,22rem)] shrink-0">
                <Peg />
                <div data-ticket-card style={{ rotate: `${TILT[it.i]}deg` }} className="relative origin-top bg-[#fffdf8] px-6 pb-7 pt-6 text-[#2b2a26] shadow-[0_16px_26px_rgba(80,60,30,0.22)]">
                  <div className="mb-3 flex justify-between border-b border-dashed border-[#cfc6b4] pb-2 font-mono text-[0.8rem] tracking-[0.14em] text-[#77726a]">
                    <span>{num(it.i)}{it.t.school ? ' · SCHOOL' : ''}</span>
                    <span>{it.t.years}</span>
                  </div>
                  <div className={`${hand.className} text-[clamp(2.3rem,3vw,3rem)] font-bold leading-[0.95] ${it.t.school ? 'text-[var(--color-accent)]' : ''}`}>{it.t.org}</div>
                  <div className="mt-2 font-mono text-[0.88rem] leading-snug text-[#77726a]">{it.t.role}</div>
                  <ul className="mt-4 space-y-1.5">
                    {it.t.notes.map((note) => (
                      <li key={note} className={`${hand.className} text-[1.5rem] leading-tight`}>– {note}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={`p${k}`} className="relative mt-6 w-[clamp(12rem,15vw,15rem)] shrink-0">
                <Peg />
                <figure data-ticket-card style={{ rotate: `${-TILT[it.i] * 1.5}deg` }} className="relative origin-top bg-white p-2.5 pb-10 shadow-[0_16px_26px_rgba(80,60,30,0.25)]">
                  <Image src={it.p.src} alt={it.p.caption} width={it.p.w} height={it.p.h} sizes="15rem" className="block h-auto w-full" />
                  <figcaption className={`${hand.className} absolute bottom-2 left-3 text-[1.4rem]`}>{it.p.caption}</figcaption>
                </figure>
              </li>
            )
          )}
          <li className="relative w-[clamp(16rem,22vw,22rem)] shrink-0">
            <Peg />
            <div data-ticket-card style={{ rotate: '-2deg' }} className="origin-top bg-[#fffdf8] px-6 pb-8 pt-6 shadow-[0_16px_26px_rgba(80,60,30,0.22)] outline-[3px] outline-dashed outline-[var(--color-accent)] -outline-offset-[10px]">
              <div className="font-mono text-[0.8rem] tracking-[0.14em] text-[#77726a]">{num(TICKETS.length)} · NEXT</div>
              <div className={`${hand.className} mt-3 text-[3.2rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
              <div className={`${hand.className} mt-3 text-[1.7rem] leading-tight text-[#b0542e]`}>↙ this is where you come in</div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}

export default function TicketRail({ trackRef, look = 'a' }: { trackRef?: React.Ref<HTMLDivElement>; look?: Look }) {
  if (look === 'b') return <LookMatcha trackRef={trackRef} />;
  if (look === 'c') return <LookLine trackRef={trackRef} />;
  return <LookPass trackRef={trackRef} />;
}
