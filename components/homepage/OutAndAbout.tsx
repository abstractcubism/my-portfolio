'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { hand } from './handFont';
import { Clip, Pin } from './TicketRail';

/**
 * MOCK: "out & about", its own section for event photos (not work).
 * Pick a look with ?out=booth|wall|board.
 */

type EventPhoto = { src: string; w: number; h: number; caption: string; pos?: string };
const EVENTS: EventPhoto[] = [
  { src: '/microsoftAI.jpg', w: 2048, h: 1536, caption: 'microsoft', pos: '62% 50%' },
  { src: '/google.jpg', w: 960, h: 1280, caption: 'google', pos: '50% 45%' },
  { src: '/bloomberg.jpg', w: 2000, h: 1333, caption: 'bloomberg', pos: '35% 40%' },
  { src: '/startup2025.jpg', w: 3600, h: 2399, caption: "startup '25" },
  { src: '/microsoftRSVP.jpg', w: 4032, h: 3024, caption: 'the microsoft crew', pos: '50% 60%' },
  { src: '/startupGrind2024.jpg', w: 1200, h: 1600, caption: 'startup grind 2024', pos: '50% 55%' },
  { src: '/startup2025CloseUp.jpg', w: 3600, h: 2400, caption: 'new friends', pos: '50% 30%' },
];

const HOVER = 'transition-transform duration-300 hover:z-50 hover:rotate-0 hover:scale-[1.25]';

function Title({ className = '', pin = '#4f8a3c' }: { className?: string; pin?: string }) {
  return (
    <div className={`relative z-30 inline-block ${className}`}>
      <h2
        className="inline-block rotate-[-1.5deg] bg-[#fbfaf3] px-5 pb-2 pt-1 leading-none text-[#2b2a26] shadow-[0_6px_14px_rgba(60,35,10,0.3)]"
        style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
      >
        out &amp; about
      </h2>
      <Pin color={pin} className="left-[0.6rem] top-[-0.4rem]" />
    </div>
  );
}

/* 1 — photo booth corner: a booth on the left, strips pegged to a string on a painted wall */
function Booth() {
  const strips = [EVENTS.slice(0, 2), EVENTS.slice(2, 4), EVENTS.slice(4, 6)];
  const labels = ['microsoft + google', "bloomberg + crew", "startup '25"];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'linear-gradient(#cfdcc1, #c3d3b3)' }}>
      {/* wainscoting */}
      <div className="absolute inset-x-0 bottom-0 h-[28%] border-t-[0.6rem] border-[#f3efe2]" style={{ background: 'repeating-linear-gradient(90deg,#3f6b37 0 9.5rem,#355d2f 9.5rem 10rem)' }} />
      <Title className="ml-[6vw] mt-[5vh]" />
      {/* the booth */}
      <div className="absolute bottom-[6%] left-[5vw] h-[70%] w-[22vw] rounded-t-[1.2rem] bg-[#2f4a2a] shadow-[0_20px_40px_rgba(30,40,20,0.45)]">
        <div className="mx-auto mt-[6%] w-[78%] rounded-md bg-[#fbf3da] py-2 text-center shadow-[0_0_0_0.3rem_#c9a24a,0_0_1.6rem_rgba(255,214,120,0.8)]">
          <span className="font-mono text-[clamp(1rem,1.6vw,1.6rem)] font-bold tracking-[0.35em] text-[#b0542e]">PHOTOS</span>
          <div className="mt-1 flex justify-center gap-2">
            {Array.from({ length: 7 }).map((_, i) => <span key={i} className="h-2 w-2 rounded-full bg-[#ffd27a] shadow-[0_0_6px_#ffc04d]" />)}
          </div>
        </div>
        <div className="absolute inset-x-[10%] bottom-0 top-[24%] overflow-hidden rounded-t-md" style={{ background: 'repeating-linear-gradient(90deg,#a63a32 0 1.1rem,#8a2e28 1.1rem 2.2rem)' }}>
          <div className="absolute inset-y-0 right-0 w-[38%] bg-[#1d1a16]/70" />
        </div>
        <span className={`${hand.className} absolute -right-[4.5rem] top-[42%] rotate-[8deg] bg-[#fbfaf3] px-3 py-0.5 text-[1.4rem] text-[#2b2a26] shadow-md`}>4 for $1 ✿</span>
      </div>
      {/* string + strips */}
      <svg className="absolute left-[33vw] top-[24%] h-24 w-[60vw]" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 8 Q300 60 600 8" fill="none" stroke="#6b4f3a" strokeWidth="1.5" />
      </svg>
      <div className="absolute left-[36vw] right-[6vw] top-[26%] flex justify-around">
        {strips.map((s, i) => (
          <div key={i} className={`relative ${HOVER}`} style={{ marginTop: ['0.6rem', '2.6rem', '0.6rem'][i], rotate: `${[-3, 2, -1.5][i]}deg` }}>
            <span aria-hidden className="absolute left-1/2 top-[-1.1rem] z-20 h-9 w-3 -translate-x-1/2 rounded-sm bg-[#c9a274] shadow" />
            <div className="w-[clamp(10rem,14vw,14rem)] bg-[#fbfaf3] p-2.5 shadow-[0_12px_22px_rgba(30,40,20,0.35)]">
              {s.map((e) => (
                <Image key={e.src} src={e.src} alt={e.caption} width={e.w} height={e.h} sizes="14rem" className="mb-2.5 aspect-[5/4] w-full object-cover" style={{ objectPosition: e.pos }} />
              ))}
              <div className={`${hand.className} text-center text-[1.35rem] leading-none text-[#2b2a26]`}>{labels[i]}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const sag = (x: number) => 22 + 30 * Math.sin(Math.PI * x * 2);

/* 2 — regulars wall: big polaroids taped to a warm wall under string lights */
function Wall() {
  const tape = ['#f3c9c1', '#cfe3b8', '#f6e2a6', '#c9dcef', '#f3c9c1', '#cfe3b8'];
  const tilt = [-4, 3, -2, 2.5, -3, 4];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 45%, #f6ecd8, #e8d6b6)' }}>
      {/* string lights */}
      <svg className="absolute inset-x-0 top-0 h-[16vh] w-full" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
        <polyline points={Array.from({ length: 101 }, (_, i) => `${i * 10},${sag(i / 100)}`).join(' ')} fill="none" stroke="#3b3a33" strokeWidth="1.2" />
      </svg>
      <div className="absolute inset-x-0 top-0 h-[16vh]" aria-hidden>
        {Array.from({ length: 13 }).map((_, i) => {
          const x = (i + 0.5) / 13;
          const y = sag(x);
          return <span key={i} className="absolute h-3.5 w-2.5 -translate-x-1/2 rounded-b-full bg-[#ffe3a3] shadow-[0_0_14px_6px_rgba(255,205,120,0.55)]" style={{ left: `${x * 100}%`, top: `${y}%` }} />;
        })}
      </div>
      <div className="relative flex h-full flex-col items-center pt-[9vh]">
        <Title pin="#d9534f" />
        <div className="mt-[5vh] grid grid-cols-3 gap-x-[3vw] gap-y-[4vh]">
          {EVENTS.map((e, i) => (
            <div key={e.src} className={`relative w-[clamp(13rem,17vw,17rem)] ${HOVER}`} style={{ rotate: `${tilt[i]}deg` }}>
              <span aria-hidden className="absolute left-1/2 top-[-0.7rem] z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] opacity-85" style={{ background: tape[i] }} />
              <div className="bg-white p-2.5 pb-1 shadow-[0_10px_20px_rgba(90,60,20,0.3)]">
                <Image src={e.src} alt={e.caption} width={e.w} height={e.h} sizes="17rem" className="aspect-[4/3] w-full object-cover" style={{ objectPosition: e.pos }} />
                <div className={`${hand.className} py-1 text-center text-[1.45rem] leading-none text-[#2b2a26]`}>{e.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3 — community board: flyers of mixed sizes with tear-off tabs on a green board in a wood frame */
type Pic = { src: string; w: number; h: number; pos?: string };
const BLOOMBERG: Pic[] = [
  { src: '/bloombergSign.jpg', w: 1189, h: 1600, pos: '70% 40%' },
  { src: '/bloombergMic.jpg', w: 1600, h: 1066, pos: '55% 40%' },
  { src: '/bloombergPanel.jpg', w: 1600, h: 1066, pos: '40% 40%' },
  { src: '/bloomberg.jpg', w: 2000, h: 1333, pos: '35% 40%' },
];

function Tabs({ n }: { n: number }) {
  return (
    <div className="flex h-8 border-t border-dashed border-[#9a968c]">
      {Array.from({ length: n }).map((_, k) => (
        <span key={k} className={`flex-1 border-r border-dashed border-[#9a968c] last:border-r-0 ${k === 2 ? 'bg-[#3a6236]' : ''}`} />
      ))}
    </div>
  );
}

function FlyerHead({ title, sub, w }: { title: string; sub: string; w: number }) {
  return (
    <>
      <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: `clamp(1.3rem, ${w * 0.11}vw, 2.2rem)` }} className="leading-none">{title}</div>
      <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#6b6860]">{sub}</div>
    </>
  );
}

/* places she visited without a good photo: little visitor badges */
const BADGES = [
  { org: 'y combinator', band: '#f26522', r: -6, l: 29, t: 62 },
  { org: 'stanford', band: '#8c1515', r: 4, l: 40, t: 60 },
  { org: 'abbvie', band: '#071d49', r: -3, l: 51, t: 64 },
  { org: 'arcellx', band: '#2a9d8f', r: 5, l: 60, t: 58 },
];

function Board() {
  // w = flyer width (vw), ar = photo aspect, l/t = position on the board (%)
  const flyers = [
    { e: EVENTS[0], title: 'microsoft', sub: 'ai tour · 2026', band: '#4a7fc1', r: -3, w: 15, ar: '4/3', l: 3, t: 22 },
    { e: EVENTS[3], title: 'startup 2025', sub: 'conference', band: '#4f8a3c', r: 2, w: 17, ar: '3/2', l: 60, t: 5 },
    { e: EVENTS[4], title: 'microsoft', sub: '2024', band: '#b07fc1', r: -2.5, w: 15, ar: '4/3', l: 80, t: 13 },
    { e: EVENTS[6], title: 'new friends', sub: "startup '25", band: '#e58fae', r: 4, w: 10.5, ar: '4/5', l: 8, t: 58 },
    { e: EVENTS[5], title: 'startup grind', sub: '2024', band: '#c0392b', r: 3, w: 12.5, ar: '4/5', l: 74, t: 50 },
  ];
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#e9e2d0] p-[3vh]">
      <div
        className="relative h-full w-full"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, #4d7a48, #3a6236)',
          boxShadow: 'inset 0 0 0 0.9rem #6b4f3a, inset 0 0 0 1.05rem #4f3a2a, inset 0 0 3rem rgba(0,0,0,0.35)',
        }}
      >
        <Title className="ml-[5vw] mt-[5vh]" pin="#e0b43a" />
        {flyers.map(({ e, title, sub, band, r, w, ar, l, t }) => (
          <div key={title + sub} className={`absolute ${HOVER}`} style={{ left: `${l}%`, top: `${t}%`, width: `${w}vw`, rotate: `${r}deg` }}>
            <Pin color={band} className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
            <div className="bg-[#fbfaf3] shadow-[0_10px_18px_rgba(0,0,0,0.35)]">
              <div className="h-2.5" style={{ background: band }} />
              <div className="px-3 pb-3 pt-2 text-[#2b2a26]">
                <FlyerHead title={title} sub={sub} w={w} />
                <Image src={e.src} alt={title} width={e.w} height={e.h} sizes={`${w}vw`} className="mt-2 w-full object-cover" style={{ aspectRatio: ar, objectPosition: e.pos }} />
              </div>
              <Tabs n={Math.round(w / 2.6)} />
            </div>
          </div>
        ))}

        {/* google: two visits side by side */}
        <div className={`absolute ${HOVER}`} style={{ left: '19%', top: '19%', width: '14vw', rotate: '2.5deg' }}>
          <Pin color="#e0b43a" className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
          <div className="bg-[#fbfaf3] shadow-[0_10px_18px_rgba(0,0,0,0.35)]">
            <div className="h-2.5 bg-[#e0b43a]" />
            <div className="px-3 pb-3 pt-2 text-[#2b2a26]">
              <FlyerHead title="google" sub="2024 · 2025" w={12} />
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <Image src="/google2024.jpg" alt="google 2024" width={1200} height={1600} sizes="7vw" className="aspect-[3/4] w-full object-cover object-[50%_40%]" />
                <Image src="/google.jpg" alt="google 2025" width={960} height={1280} sizes="7vw" className="aspect-[3/4] w-full object-cover object-[50%_45%]" />
              </div>
            </div>
            <Tabs n={5} />
          </div>
        </div>

        {/* the big one: discover bloomberg, women in data (group shot + 4 small) */}
        <div className={`absolute ${HOVER} hover:scale-[1.12]`} style={{ left: '34%', top: '7%', width: '23vw', rotate: '-1.5deg' }}>
          <Pin color="#d9534f" className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
          <div className="bg-[#fbfaf3] shadow-[0_10px_18px_rgba(0,0,0,0.35)]">
            <div className="h-2.5 bg-[#d9534f]" />
            <div className="px-3 pb-3 pt-2 text-[#2b2a26]">
              <FlyerHead title="discover bloomberg" sub="women in data · 2025" w={17} />
              <Image src="/bloombergGroup.jpg" alt="discover bloomberg: women in data group photo" width={1600} height={1066} sizes="23vw" className="mt-2 aspect-[16/9] w-full object-cover object-[50%_60%]" />
              <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                {BLOOMBERG.map((p) => (
                  <Image key={p.src} src={p.src} alt="" width={p.w} height={p.h} sizes="6vw" className="aspect-square w-full object-cover" style={{ objectPosition: p.pos }} />
                ))}
              </div>
            </div>
            <Tabs n={9} />
          </div>
        </div>

        {BADGES.map(({ org, band, r, l, t }) => (
          <div key={org} className={`absolute w-[8.5vw] ${HOVER}`} style={{ left: `${l}%`, top: `${t}%`, rotate: `${r}deg` }}>
            <Clip className="left-1/2 -top-2 -translate-x-1/2" />
            <div className="overflow-hidden rounded-[0.35rem] bg-[#fbfaf3] text-center shadow-[0_8px_14px_rgba(0,0,0,0.35)]">
              <div className="pb-1 pt-3 font-mono text-[0.6rem] font-bold tracking-[0.3em] text-white" style={{ background: band }}>VISITOR</div>
              <div className="px-2 pb-2.5 pt-1.5 leading-none text-[#2b2a26]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(1rem, 1.35vw, 1.4rem)' }}>{org}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OutAndAbout() {
  const [v, setV] = useState<string | null>(null);
  useEffect(() => setV(new URLSearchParams(window.location.search).get('out')), []);
  if (!v) return null;
  return (
    <section id="out-and-about" className="relative h-screen w-full">
      {v === 'booth' && <Booth />}
      {v === 'wall' && <Wall />}
      {v === 'board' && <Board />}
    </section>
  );
}
