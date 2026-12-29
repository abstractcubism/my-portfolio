'use client';

import Image from 'next/image';
import StringLights from '@/components/night/StringLights';
import { useEffect, useRef, useState } from 'react';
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

/* 3 — community board: a busy board of flyers + polaroids in mixed sizes on green felt in a wood frame */
type Item = {
  kind: 'flyer' | 'polaroid';
  src: string; w: number; h: number; pos?: string;
  title: string; sub?: string; band: string;
  ar: string; width: number; l: number; t: number; r: number;
};

const ITEMS: Item[] = [
  // top row
  { kind: 'flyer', src: '/microsoftAI.jpg', w: 2048, h: 1536, pos: '62% 50%', title: 'microsoft', sub: 'ai tour · 2026', band: '#4a7fc1', ar: '4/3', width: 15.5, l: 2.5, t: 21, r: -3 },
  { kind: 'polaroid', src: '/google2024.jpg', w: 1200, h: 1600, pos: '50% 40%', title: 'google 2024', band: '#f6e2a6', ar: '3/4', width: 11, l: 18.5, t: 12, r: 3 },
  { kind: 'flyer', src: '/bloombergGroup.jpg', w: 1600, h: 1066, pos: '50% 60%', title: 'bloomberg', sub: 'women in data · 2025', band: '#d9534f', ar: '16/9', width: 20, l: 31, t: 4, r: -1.5 },
  { kind: 'polaroid', src: '/bloombergSign.jpg', w: 1189, h: 1600, pos: '60% 35%', title: '#techatbloomberg', band: '#f3c9c1', ar: '4/5', width: 10.5, l: 51.5, t: 10, r: 4 },
  { kind: 'flyer', src: '/startup2025.jpg', w: 3600, h: 2399, title: 'startup grind', sub: '2025', band: '#4f8a3c', ar: '3/2', width: 16, l: 63.5, t: 3, r: 2 },
  { kind: 'polaroid', src: '/microsoftRSVP.jpg', w: 4032, h: 3024, pos: '50% 60%', title: 'microsoft 2024', band: '#c9dcef', ar: '4/3', width: 13, l: 83, t: 5, r: -3 },
  // bottom row
  { kind: 'flyer', src: '/google.jpg', w: 960, h: 1280, pos: '50% 45%', title: 'google', sub: '2025', band: '#e0b43a', ar: '1/1', width: 11.5, l: 19, t: 57, r: -2.5 },
  { kind: 'polaroid', src: '/bloombergMic.jpg', w: 1600, h: 1066, pos: '55% 40%', title: 'on the mic', band: '#cfe3b8', ar: '4/3', width: 14, l: 31, t: 45, r: -4 },
  { kind: 'flyer', src: '/bloombergPanel.jpg', w: 1600, h: 1066, pos: '40% 40%', title: 'bloomberg', sub: 'panel · 2025', band: '#d9534f', ar: '4/3', width: 14, l: 46, t: 51, r: 2.5 },
  { kind: 'flyer', src: '/startupGrind2024.jpg', w: 1200, h: 1600, pos: '50% 55%', title: 'startup grind', sub: '2024', band: '#c0392b', ar: '4/5', width: 12, l: 62.5, t: 41, r: -2 },
  { kind: 'polaroid', src: '/bloomberg.jpg', w: 2000, h: 1333, pos: '35% 40%', title: 'women in data', band: '#f6e2a6', ar: '4/3', width: 14, l: 78, t: 58, r: 3.5 },
  { kind: 'flyer', src: '/arcellx.jpg', w: 1023, h: 512, pos: '50% 50%', title: 'arcellx', sub: 'road to silicon valley · 2025', band: '#2a9d8f', ar: '2/1', width: 15.5, l: 79.5, t: 33, r: -2 },
];

function Tabs({ n }: { n: number }) {
  return (
    <div className="flex h-7 border-t border-dashed border-[#9a968c]">
      {Array.from({ length: n }).map((_, k) => (
        <span key={k} className={`flex-1 border-r border-dashed border-[#9a968c] last:border-r-0 ${k === 2 ? 'bg-[#3a6236]' : ''}`} />
      ))}
    </div>
  );
}

const PIN_COLORS = ['#d9534f', '#e0b43a', '#4a7fc1', '#4f8a3c', '#b07fc1'];

type Off = { x: number; y: number };

/* hand-placed nudges so the photos sit loosely, not on a tidy grid */
const HAND = [
  { x: -2.2, y: 1.5 }, { x: 1.8, y: -2.0 }, { x: -1.0, y: 2.5 }, { x: 2.6, y: -1.0 }, { x: -2.8, y: 0.5 }, { x: 0.6, y: 2.0 },
  { x: 2.0, y: -2.5 }, { x: -1.6, y: 1.0 }, { x: 1.2, y: -1.5 }, { x: -2.4, y: 2.2 }, { x: 0.4, y: -0.5 }, { x: -0.8, y: 1.8 },
];
/* varied tilts so the photos look tossed on, not lined up */
const TILT = [-6, 4, -3, 7, -5, 2, 5, -7, 3, -2, 6, -4];

function BoardItem({ it, i, off, onDrag }: { it: Item; i: number; off: Off; onDrag: (src: string, x: number, y: number) => void }) {
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);
  const [lifted, setLifted] = useState(false);
  const img = <Image src={it.src} alt={it.title} width={it.w} height={it.h} sizes="22vw" draggable={false} className="pointer-events-none w-full object-cover" style={{ aspectRatio: it.ar, objectPosition: it.pos }} />;
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, ox: off.x, oy: off.y };
    setLifted(true);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d) onDrag(it.src, d.ox + e.clientX - d.px, d.oy + e.clientY - d.py);
  };
  const onUp = () => { drag.current = null; setLifted(false); };
  return (
    <div
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className="relative cursor-grab touch-none select-none active:cursor-grabbing [&_*]:select-none"
      onDragStart={(e) => e.preventDefault()}
      style={{ transform: `translate(calc(${HAND[i % HAND.length].x}vw + ${off.x}px), calc(${HAND[i % HAND.length].y}vh + ${off.y}px)) rotate(${TILT[i % TILT.length]}deg)`, zIndex: lifted ? 60 : 10 + (i % 4) }}
    >
      {it.kind === 'polaroid' ? (
        <div className={HOVER}>
          <span aria-hidden className="absolute left-1/2 top-[-0.7rem] z-10 h-6 w-[45%] -translate-x-1/2 rotate-[-5deg] opacity-85" style={{ background: `repeating-linear-gradient(90deg, ${it.band} 0 0.5rem, color-mix(in oklab, ${it.band} 60%, white) 0.5rem 1rem)` }} />
          <div className="bg-white p-2 pb-1 shadow-[0_10px_18px_rgba(0,0,0,0.35)]">
            {img}
            <div className={`${hand.className} py-1 text-center leading-none text-[#2b2a26]`} style={{ fontSize: 'clamp(1rem, 1.3vw, 1.5rem)' }}>{it.title}</div>
          </div>
        </div>
      ) : (
        <div className={HOVER}>
          <Pin color={PIN_COLORS[i % PIN_COLORS.length]} className="left-1/2 top-[-0.5rem] -translate-x-1/2" />
          <div className="bg-[#fbfaf3] shadow-[0_10px_18px_rgba(0,0,0,0.35)]">
            <div className="h-2.5" style={{ background: it.band }} />
            <div className="px-2.5 pb-2.5 pt-2 text-[#2b2a26]">
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(1.1rem, 1.5vw, 1.9rem)' }} className="leading-none">{it.title}</div>
              {it.sub && <div className="mb-2 mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#6b6860]">{it.sub}</div>}
              {img}
            </div>
            <Tabs n={Math.max(4, Math.round(it.width / 2.4))} />
          </div>
        </div>
      )}
    </div>
  );
}

/* places she visited without a good photo: visitor badges tucked in the bottom-left corner */
const BADGES = [
  { org: 'y combinator', band: '#f26522', r: -6, l: 4, t: 84 },
  { org: 'stanford', band: '#8c1515', r: 4, l: 14, t: 86 },
  { org: 'abbvie', band: '#071d49', r: -3, l: 24, t: 84 },
];

/* little bits of life: her stickers stuck straight on the board, a few loose pins */
const STICKERS = [
  { src: '/stickers/matchasticker.png', l: 28, t: 37, s: 5, r: -12 },
  { src: '/stickers/recieptsticker.png', l: 58.5, t: 79, s: 5.5, r: 10 },
  { src: '/stickers/profilesticker.png', l: 71, t: 84, s: 5.5, r: 8 },
  { src: '/stickers/adobesticker.png', l: 57, t: 39, s: 4, r: -8 },
];
const LOOSE_PINS = [
  { c: '#e0b43a', l: 15, t: 56 },
  { c: '#4a7fc1', l: 44, t: 40 },
  { c: '#d9534f', l: 74, t: 88 },
  { c: '#4f8a3c', l: 96, t: 50 },
  { c: '#b07fc1', l: 27, t: 92 },
];

/* a loose pin you can pull out of the felt and move */
function DragPin({ id, left, top, color, off, onDrag }: { id: string; left: number; top: number; color: string; off: Off; onDrag: (id: string, x: number, y: number) => void }) {
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);
  return (
    <div
      className="absolute z-40 cursor-grab touch-none select-none active:cursor-grabbing"
      style={{ left: `${left}%`, top: `${top}%`, transform: `translate(${off.x}px, ${off.y}px)` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { px: e.clientX, py: e.clientY, ox: off.x, oy: off.y };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (d) onDrag(id, d.ox + e.clientX - d.px, d.oy + e.clientY - d.py);
      }}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}
    >
      <Pin color={color} className="left-0 top-0" />
    </div>
  );
}

function Board() {
  const [offs, setOffs] = useState<Record<string, Off>>({});
  return (
    <div data-night-surface="frame" className="relative flex h-full w-full items-center justify-center bg-[#e9e2d0] p-[3vh]">
      <div
        data-night-surface="felt"
        className="relative h-full w-full overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, #4d7a48, #3a6236)',
          boxShadow: 'inset 0 0 0 0.9rem #6b4f3a, inset 0 0 0 1.05rem #4f3a2a, inset 0 0 3rem rgba(0,0,0,0.35)',
        }}
      >
        {/* faint marks left by old flyers */}
        <div aria-hidden className="absolute inset-0 opacity-[0.12]" style={{ background: 'radial-gradient(circle at 42% 88%, #fff 0 0.15rem, transparent 0.2rem), radial-gradient(circle at 57% 42%, #fff 0 0.15rem, transparent 0.2rem), radial-gradient(circle at 12% 50%, #fff 0 0.15rem, transparent 0.2rem), radial-gradient(circle at 88% 92%, #fff 0 0.15rem, transparent 0.2rem)' }} />
        <Title className="ml-[3.5vw] mt-[4.5vh]" pin="#e0b43a" />
        {LOOSE_PINS.map((p, i) => (
          <DragPin key={'p' + i} id={'p' + i} left={p.l} top={p.t} color={p.c} off={offs['p' + i] ?? { x: 0, y: 0 }} onDrag={(id, x, y) => setOffs((o) => ({ ...o, [id]: { x, y } }))} />
        ))}
        <div className="absolute inset-0 grid grid-cols-6 content-center gap-x-[1.5vw] gap-y-[5vh] px-[5vw] pb-[16vh] pt-[18vh]">
          {ITEMS.map((it, i) => (
            <BoardItem key={it.src} it={it} i={i} off={offs[it.src] ?? { x: 0, y: 0 }} onDrag={(src, x, y) => setOffs((o) => ({ ...o, [src]: { x, y } }))} />
          ))}
        </div>
        {STICKERS.map((st) => (
          <Image key={st.src} src={st.src} alt="" width={140} height={140} aria-hidden className="pointer-events-none absolute z-30 object-contain drop-shadow-[0_3px_3px_rgba(0,0,0,0.3)]" style={{ left: `${st.l}%`, top: `${st.t}%`, width: `${st.s}vw`, height: `${st.s}vw`, rotate: `${st.r}deg` }} />
        ))}
        {BADGES.map(({ org, band, r, l, t }) => (
          <div key={org} className={`absolute z-20 w-[8vw] ${HOVER}`} style={{ left: `${l}%`, top: `${t}%`, rotate: `${r}deg` }}>
            <Clip className="left-1/2 -top-2 -translate-x-1/2" />
            <div className="overflow-hidden rounded-[0.35rem] bg-[#fbfaf3] text-center shadow-[0_8px_14px_rgba(0,0,0,0.35)]">
              <div className="pb-1 pt-3 font-mono text-[0.55rem] font-bold tracking-[0.3em] text-white" style={{ background: band }}>VISITOR</div>
              <div className="px-2 pb-2 pt-1.5 leading-none text-[#2b2a26]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(0.95rem, 1.25vw, 1.35rem)' }}>{org}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OutAndAbout() {
  const [v, setV] = useState('board');
  useEffect(() => setV(new URLSearchParams(window.location.search).get('out') ?? 'board'), []);
  return (
    <section id="out-and-about" className="relative h-screen w-full">
      {v === 'booth' && <Booth />}
      {v === 'wall' && <Wall />}
      {v === 'board' && <Board />}
      <StringLights className="inset-x-0 top-0 z-[61] h-[9vh]" bulbs={24} sag={0.75} swags={3} colors={['#ff8fc2', '#ffd58a', '#9df29a', '#9cc8ff']} />
    </section>
  );
}
