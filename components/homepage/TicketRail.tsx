'use client';

import Image from 'next/image';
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

function Label() {
  return (
    <div className="pointer-events-none relative z-30 px-6 pt-[7vh]">
      <div className="mx-auto flex max-w-5xl items-baseline justify-between md:max-w-6xl md:px-6">
        <h2
          className="leading-none text-[#fbf6ea] [text-shadow:0_2px_10px_rgba(60,35,10,0.45)]"
          style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.01em' }}
        >
          experience &amp; education
        </h2>
        <div className="flex items-center gap-6">
          <span className="font-mono text-xs tracking-[0.2em] text-[#fbf6ea]/80 motion-reduce:hidden">keep scrolling →</span>
          <Link
            href="/about"
            className={`${hand.className} pointer-events-auto inline-flex rotate-[-2deg] items-center gap-2 border-[3px] border-[#2b2a26] bg-[#fbfaf3] px-5 py-1.5 text-[1.7rem] font-bold leading-none text-[#2b2a26] shadow-[0_4px_0_#2b2a26] transition-transform hover:-translate-y-0.5 hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]`}
          >
            more about me <span aria-hidden>→</span>
          </Link>
        </div>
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
      {i % 3 !== 1 && <Tape i={i} />}
      {t.sticker && (
        <Image src={t.sticker} alt="" width={110} height={110} className="absolute -bottom-5 -right-6 z-10 h-[5.5rem] w-[5.5rem] rotate-[12deg] object-contain" />
      )}
    </div>
  );
}

/* ── corkboard: cork speckle inside a wooden frame ── */
const CORK = {
  backgroundColor: '#c99a63',
  backgroundImage: [
    'radial-gradient(circle at 20% 30%, rgba(90,55,20,0.35) 0 1px, transparent 1.5px)',
    'radial-gradient(circle at 70% 60%, rgba(90,55,20,0.3) 0 1.2px, transparent 2px)',
    'radial-gradient(circle at 40% 80%, rgba(255,235,200,0.35) 0 1px, transparent 1.6px)',
    'radial-gradient(circle at 85% 15%, rgba(120,75,30,0.35) 0 2px, transparent 2.6px)',
    'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,225,180,0.25), transparent 70%)',
  ].join(','),
  backgroundSize: '7px 7px, 11px 11px, 9px 9px, 23px 23px, 100% 100%',
  boxShadow: 'inset 0 0 0 0.9rem #6b4f3a, inset 0 0 0 1.05rem #4f3a2a, inset 0 0 3rem rgba(60,35,10,0.45)',
} as const;

export default function TicketRail({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden motion-reduce:overflow-x-auto" style={CORK}>
      <Label />
      <div ref={trackRef} data-rail-track className="relative flex min-h-0 w-max flex-1 flex-col justify-center pb-[6vh] will-change-transform">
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
          <li className="relative w-[clamp(17rem,25vw,25rem)] shrink-0">
            <span aria-hidden className="absolute left-1/2 top-0 z-30 h-6 w-6 -translate-x-1/2 rounded-full" style={BEARING} />
            <div data-ticket-card className="relative origin-top will-change-transform" style={{ rotate: '-1deg' }}>
              <div className="bg-[#fbfaf3] px-6 pb-8 pt-8 font-mono text-[#2b2a26] outline-[3px] outline-dashed outline-[var(--color-accent)] -outline-offset-[10px]">
                <div className="text-[0.8rem] tracking-[0.18em] text-[#6b6860]">ORDER {num(TICKETS.length)} · NEXT UP</div>
                <div className={`${hand.className} mt-3 text-[3.3rem] font-bold leading-none text-[var(--color-accent)]`}>your team</div>
                <div className={`${hand.className} mt-3 text-[1.8rem] leading-tight text-[#b0542e]`}>↙ this is where you come in</div>
                <Link href="/about" className="mt-5 inline-block border-2 border-[#2b2a26] px-3 py-1 text-[0.75rem] shadow-[0_3px_0_#2b2a26] transition-transform hover:-translate-y-0.5">full story →</Link>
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
