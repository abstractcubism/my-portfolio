'use client';

import Link from 'next/link';
import NightShade from '@/components/night/NightShade';
import { useState, type CSSProperties, type ReactNode } from 'react';
import type { IconType } from 'react-icons';
import {
  SiPython, SiPostgresql, SiTypescript, SiJavascript, SiOpenjdk, SiC, SiR,
  SiPandas, SiScikitlearn, SiGit, SiDocker, SiReact, SiNextdotjs,
  SiTailwindcss, SiGreensock, SiSupabase, SiStripe, SiClerk, SiFlask,
} from 'react-icons/si';
import { hand } from './handFont';

/**
 * "the pantry": the desktop skills section. Skills are labelled tea-shop
 * containers on shelves. Picking a drink (a role) on the chalkboard menu turns
 * the containers it needs matcha green, builds the drink in its own glass on
 * the counter, and pins the projects/jobs that used those skills.
 * Phones keep the plain list in HeroTechStack.
 */

type Role = 'd' | 'a' | 's' | 'all';
type Group = 'lang' | 'data' | 'ai' | 'web' | 'ops';
type Skill = { name: string; group: Group; roles: string; icon: ReactNode };

const INK = '#2b2a26';

/* --- icons: brand marks where they exist, small drawn glyphs otherwise --- */
const si = (I: IconType) => <I aria-hidden="true" />;
const glyph = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const MCP_PATH = 'M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245';

// roles: d = data scientist, a = ai engineer, s = software engineer
const SKILLS: Skill[] = [
  { name: 'python', group: 'lang', roles: 'das', icon: si(SiPython) },
  { name: 'sql', group: 'lang', roles: 'ds', icon: si(SiPostgresql) },
  { name: 'typescript', group: 'lang', roles: 'as', icon: si(SiTypescript) },
  { name: 'javascript', group: 'lang', roles: 's', icon: si(SiJavascript) },
  { name: 'java', group: 'lang', roles: 's', icon: si(SiOpenjdk) },
  { name: 'c', group: 'lang', roles: 's', icon: si(SiC) },
  { name: 'r', group: 'lang', roles: 'd', icon: si(SiR) },
  { name: 'git', group: 'ops', roles: 'das', icon: si(SiGit) },
  { name: 'docker', group: 'ops', roles: 's', icon: si(SiDocker) },

  { name: 'pandas', group: 'data', roles: 'd', icon: si(SiPandas) },
  { name: 'matplotlib', group: 'data', roles: 'd', icon: glyph(<path d="M3 20h18M4 17l5-6 4 3 6-9" />) },
  { name: 'scikit-learn', group: 'data', roles: 'da', icon: si(SiScikitlearn) },
  { name: 'microsoft fabric', group: 'data', roles: 'd', icon: glyph(<path d="M4 6l8-3 8 3-8 3zM4 12l8 3 8-3M4 18l8 3 8-3" />) },
  { name: 'llms', group: 'ai', roles: 'a', icon: glyph(<><path d="M4 5h16v11H9l-5 4z" /><path d="M12 7.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="currentColor" stroke="none" /></>) },
  { name: 'mcp', group: 'ai', roles: 'a', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d={MCP_PATH} fill="currentColor" /></svg> },
  { name: 'azure ai foundry', group: 'ai', roles: 'a', icon: glyph(<><path d="M12 3l9 17H3z" /><path d="M12 10l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="currentColor" stroke="none" /></>) },
  { name: 'servicenow', group: 'ops', roles: 'a', icon: glyph(<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" /></>) },

  { name: 'react', group: 'web', roles: 's', icon: si(SiReact) },
  { name: 'next.js', group: 'web', roles: 's', icon: si(SiNextdotjs) },
  { name: 'tailwind css', group: 'web', roles: 's', icon: si(SiTailwindcss) },
  { name: 'gsap', group: 'web', roles: 's', icon: si(SiGreensock) },
  { name: 'supabase', group: 'web', roles: 's', icon: si(SiSupabase) },
  { name: 'stripe', group: 'web', roles: 's', icon: si(SiStripe) },
  { name: 'clerk', group: 'web', roles: 's', icon: si(SiClerk) },
  { name: 'flask', group: 'web', roles: 'as', icon: si(SiFlask) },
];
const SHELVES = [SKILLS.slice(0, 9), SKILLS.slice(9, 17), SKILLS.slice(17)];

type Glass = 'mug' | 'tumbler' | 'mason' | 'bowl';
type Drink = { name: string; glass: Glass; layers: [string, string][] }; // [skills, colour], bottom first
const DRINKS: Record<Role, Drink> = {
  d: { name: 'the data scientist', glass: 'mug', layers: [['python', '#5a3a22'], ['pandas · matplotlib', '#c9a84c'], ['scikit-learn · fabric', '#efe4cf'], ['sql · r', '#e8eef0'], ['git', '#fffdf8']] },
  a: { name: 'the ai engineer', glass: 'tumbler', layers: [['python', '#6f8f52'], ['llms', '#3f2716'], ['azure ai foundry', '#efe4cf'], ['mcp', '#fffdf8'], ['servicenow · flask', '#c9a84c']] },
  s: { name: 'the software engineer', glass: 'mason', layers: [['typescript · javascript', '#4a2f1b'], ['react · next.js', '#efe4cf'], ['tailwind · gsap', '#e2c46a'], ['supabase · stripe · clerk', '#6b3e1f'], ['git · docker', '#fffdf8']] },
  all: { name: 'the works', glass: 'bowl', layers: [['python · sql', '#6f8f52'], ['llms · mcp', '#3f2716'], ['react · next.js', '#efe4cf'], ['pandas · scikit-learn', '#e2c46a'], ['git · docker', '#fffdf8']] },
};

type Served = { name: string; href: string; skills: string[]; roles: string };
const SERVED: Served[] = [
  { name: 'reroot', href: '/projects', skills: ['react', 'typescript', 'flask', 'tailwind css', 'llms', 'docker'], roles: 'as' },
  { name: 'dj y', href: '/projects', skills: ['python', 'mcp', 'llms'], roles: 'a' },
  { name: "macy's", href: '/about', skills: ['python', 'llms', 'azure ai foundry'], roles: 'ad' },
  { name: 'cs group', href: '/about', skills: ['azure ai foundry', 'servicenow', 'python', 'microsoft fabric', 'sql'], roles: 'ad' },
  { name: 'taxflow', href: '/about', skills: ['python', 'stripe', 'llms', 'scikit-learn', 'pandas'], roles: 'das' },
  { name: 'oit walk-in tracker', href: '/projects', skills: ['javascript', 'sql'], roles: 'sd' },
  { name: 'this site', href: '/projects', skills: ['next.js', 'typescript', 'gsap', 'tailwind css'], roles: 's' },
];

const inOrder = (roles: string, r: Role) => r === 'all' || roles.includes(r);

/* ------------------------------------------------------------------ */
/* containers                                                          */
/* ------------------------------------------------------------------ */

type Shape = 'pouch' | 'tin' | 'caddy' | 'box' | 'tall' | 'wrapped';
// shape, width, height (rem) — repeats across the shelves for a mixed tea-shop look
const MIX: [Shape, number, number][] = [
  ['pouch', 5.6, 7.4], ['tin', 4.9, 6], ['caddy', 5.6, 6.9], ['box', 5.4, 5.6], ['tall', 4.3, 7.6],
  ['wrapped', 5.6, 6.3], ['pouch', 4.9, 6], ['caddy', 5.2, 6], ['box', 5.8, 6.9],
];
const PALETTE: Record<Group, [string, string]> = {
  lang: ['#6f8f52', '#8fae6b'], data: ['#c9a84c', '#e2c46a'], ai: ['#8fae6b', '#c8dcb0'],
  web: ['#b0542e', '#d9a78b'], ops: ['#9a6d43', '#c9a06a'],
};
const B = `3px solid ${INK}`;
const abs = (s: CSSProperties): CSSProperties => ({ position: 'absolute', ...s });
const metalLid: CSSProperties = { border: B, borderRadius: '.35rem', background: 'linear-gradient(90deg,#b9b4a8,#f1efe9 35%,#cfcac0 60%,#a8a397)' };

function Label({ skill, top, h, radius, inset = '.3rem', ring, clip }: {
  skill: Skill; top: number; h: number; radius: string; inset?: string; ring: string; clip?: string;
}) {
  const n = skill.name.length;
  const fs = n > 12 ? 0.62 : n > 9 ? 0.63 : n > 6 ? 0.76 : 0.86;
  return (
    <span
      className="flex flex-col items-center justify-center gap-[0.08rem] text-center"
      style={abs({
        left: inset, right: inset, top: `${top}rem`, height: `${h}rem`, zIndex: 3,
        background: '#fffdf8', border: `2px solid ${INK}`, borderRadius: radius, padding: '.15rem .2rem',
        boxShadow: `inset 0 0 0 .14rem #fffdf8, inset 0 0 0 .24rem ${ring}55`, clipPath: clip,
      })}
    >
      <span className="block h-[1.3rem] w-[1.3rem] [&>svg]:h-full [&>svg]:w-full" style={{ color: ring }}>{skill.icon}</span>
      <span className="font-bold leading-none" style={{ fontSize: `${fs}rem`, color: INK }}>{skill.name}</span>
    </span>
  );
}

function Container({ skill, shape, w, h, hit }: { skill: Skill; shape: Shape; w: number; h: number; hit: boolean }) {
  const [c1, c2] = hit ? ['#4f7a3a', '#8fae6b'] : PALETTE[skill.group];
  const ring = hit ? '#4f7a3a' : c1;
  const pale = hit ? '#dfe9cf' : '#fffdf8';
  const L = (top: number, lh: number, radius: string, inset?: string, clip?: string) =>
    <Label skill={skill} top={top} h={lh} radius={radius} inset={inset} ring={ring} clip={clip} />;
  let body: ReactNode;

  if (shape === 'tin') body = <>
    <span style={abs({ left: '-.15rem', right: '-.15rem', top: 0, height: '1.2rem', ...metalLid })} />
    <span style={abs({ left: 0, right: 0, top: '1.05rem', bottom: 0, border: B, borderRadius: '0 0 .35rem .35rem', background: `linear-gradient(90deg,${c1},${c2} 35%,${c2} 55%,${c1})` })} />
    {L(h * .34, h * .46, '.2rem')}
  </>;
  else if (shape === 'box') body = <>
    <span style={abs({ left: '-.2rem', right: '-.2rem', top: 0, height: '1.4rem', border: B, background: c1, borderRadius: '.2rem' })} />
    <span style={abs({ left: 0, right: 0, top: '1.25rem', bottom: 0, border: B, background: `repeating-linear-gradient(45deg,#ffffff22 0 .35rem,#0000 .35rem .7rem),${c2}` })} />
    {L(h * .3, h * .6, '50%', '.2rem')}
  </>;
  else if (shape === 'pouch') body = <>
    <span style={abs({ inset: 0, border: B, background: hit ? c2 : '#c9a06a', clipPath: 'polygon(0 12%,8% 0,92% 0,100% 12%,100% 100%,0 100%)', borderRadius: '.2rem' })} />
    <span style={abs({ left: '-.1rem', right: '-.1rem', top: '.5rem', height: '.5rem', borderTop: B, borderBottom: `2px dashed ${INK}88` })} />
    {L(h * .3, h * .48, '.6rem', '.4rem')}
    <span style={abs({ left: '.5rem', right: '.5rem', bottom: '.35rem', height: `${h * .12}rem`, border: `2px solid ${INK}`, borderRadius: '.5rem', background: `radial-gradient(${c1} 1.5px,transparent 2px) 0 0/.6rem .55rem,radial-gradient(${c1} 1.5px,transparent 2px) .3rem .28rem/.6rem .55rem,${c2}` })} />
  </>;
  else if (shape === 'caddy') body = <>
    <span style={abs({ left: '-.15rem', right: '-.15rem', top: 0, height: '1.8rem', border: B, borderRadius: '50% 50% .3rem .3rem/100% 100% .3rem .3rem', background: `linear-gradient(90deg,${c1},${c2} 40%,${c1})` })} />
    <span style={abs({ left: '42%', right: '42%', top: '-.5rem', height: '.6rem', background: INK, borderRadius: '50%' })} />
    <span style={abs({ left: 0, right: 0, top: '1.6rem', bottom: 0, border: B, borderRadius: '0 0 .4rem .4rem', background: `radial-gradient(${c2} 2px,transparent 2.5px) 0 0/.8rem .8rem,${pale}` })} />
    {L(h * .38, h * .46, '.9rem')}
  </>;
  else if (shape === 'tall') body = <>
    <span style={abs({ left: '-.1rem', right: '-.1rem', top: 0, height: '1rem', border: B, borderRadius: '.3rem', background: INK })} />
    <span style={abs({ left: 0, right: 0, top: '.85rem', bottom: 0, border: B, borderRadius: '0 0 .3rem .3rem', background: `linear-gradient(90deg,${c1},${c2} 40%,${c1})` })} />
    {L(h * .28, h * .5, '2rem 2rem .3rem .3rem')}
  </>;
  else body = <>
    <span style={abs({ left: '-.15rem', right: '-.15rem', top: 0, height: '1.2rem', ...metalLid })} />
    <span style={abs({ left: 0, right: 0, top: '1.05rem', bottom: 0, border: B, borderRadius: '0 0 .35rem .35rem', backgroundColor: pale, backgroundImage: `linear-gradient(135deg,${c2} 25%,transparent 25%),linear-gradient(225deg,${c2} 25%,transparent 25%),linear-gradient(45deg,${c2} 25%,transparent 25%),linear-gradient(315deg,${c2} 25%,transparent 25%)`, backgroundSize: '1rem 1rem' })} />
    {L(h * .34, h * .5, '.3rem', '.45rem', 'polygon(0 0,100% 0,100% 100%,50% 88%,0 100%)')}
  </>;

  return (
    <li
      className="relative shrink-0 list-none transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(.3,1.5,.5,1)]"
      style={{ width: `${w}rem`, height: `${h}rem`, transform: hit ? 'translateY(-.7rem)' : undefined, opacity: hit ? 1 : 0.42, filter: hit ? undefined : 'grayscale(1)' }}
      aria-label={`${skill.name}${hit ? ' (in this order)' : ''}`}
      data-stocked={hit || undefined}
    >
      {hit && (
        <span aria-hidden="true" className="absolute -right-2 -top-3.5 z-[5] flex h-6 w-6 items-center justify-center rounded-full text-[0.85rem] font-bold text-[#fffdf8]" style={{ background: '#23661a', border: `2.5px solid ${INK}` }}>✓</span>
      )}
      {body}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* the drink                                                           */
/* ------------------------------------------------------------------ */

const STEAM = (
  <svg viewBox="0 0 60 50" className="w-[6rem]" aria-hidden="true">
    <g fill="none" stroke="#bdb6a6" strokeWidth="4" strokeLinecap="round">
      <path className="cafe-steam" d="M15 45 q-8 -14 0 -28 q8 -12 0 -16" />
      <path className="cafe-steam [animation-delay:1s]" d="M32 45 q8 -14 0 -26 q-8 -12 0 -18" />
      <path className="cafe-steam [animation-delay:2s]" d="M48 45 q-6 -12 0 -22" />
    </g>
  </svg>
);

function Layers({ drink, radius, clip }: { drink: Drink; radius?: string; clip?: string }) {
  const n = drink.layers.length;
  return (
    <div className="absolute inset-0 overflow-hidden bg-white/70" style={{ borderRadius: radius, clipPath: clip }}>
      <div className="absolute inset-x-0 bottom-0 top-[1.6rem] flex flex-col-reverse">
        {drink.layers.map(([, col], i) => (
          <div key={i} className="origin-bottom motion-safe:animate-[pantry-pour_.45s_ease-out_both]"
            style={{ height: `${100 / n}%`, background: col, borderTop: `2px solid ${INK}22`, animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
      <span className="absolute left-[12%] top-[.8rem] bottom-[1.4rem] w-[.55rem] rounded-full bg-white/50" />
    </div>
  );
}

function DrinkOnCounter({ drink }: { drink: Drink }) {
  // geometry (rem) per glass; the counter top sits at 46rem
  const G = {
    tumbler: { x: 35, y: 30.4, w: 9.6, h: 15.6 },
    mug: { x: 34, y: 35.4, w: 12, h: 10.6 },
    mason: { x: 34.5, y: 31.2, w: 10.4, h: 14.8 },
    bowl: { x: 34.8, y: 38.2, w: 15, h: 6.6 },
  }[drink.glass];
  const top = drink.glass === 'tumbler' ? G.y : G.y - 1.6;
  const height = drink.glass === 'tumbler' ? G.h : G.h + 1.6;
  const lh = (height - 1.6) / drink.layers.length;
  const radius = { tumbler: undefined, mug: '.5rem .5rem 2rem 2rem', mason: '1rem 1rem 1.2rem 1.2rem', bowl: '.4rem .4rem 50% 50%/.4rem .4rem 95% 95%' }[drink.glass];
  const clip = drink.glass === 'tumbler' ? 'polygon(0 0,100% 0,92% 100%,8% 100%)' : undefined;
  const labelX = G.x + G.w + (drink.glass === 'bowl' ? -0.6 : 0);

  return (
    <div key={drink.name} aria-hidden="true">
      {(drink.glass === 'tumbler' || drink.glass === 'mason') && (
        <span className="absolute z-[7] w-4 origin-top rotate-[10deg] rounded-[.6rem] bg-[#8fae6b]"
          style={{ left: `${G.x + G.w * 0.6}rem`, top: '27.6rem', height: '12rem', border: B }} />
      )}
      {(drink.glass === 'mug' || drink.glass === 'bowl') && (
        <span className="absolute z-[6]" style={{ left: `${G.x + 3}rem`, top: `${G.y - (drink.glass === 'bowl' ? 6 : 5.2)}rem` }}>{STEAM}</span>
      )}
      {drink.glass === 'mug' && <span className="absolute z-[7] h-24 w-16 rounded-l-[3rem] border-4 border-r-0 bg-white/25" style={{ left: `${G.x - 3.2}rem`, top: `${G.y + 1}rem`, borderColor: INK }} />}
      {drink.glass === 'mason' && <span className="absolute z-[7] h-32 w-16 rounded-l-[2rem] border-4 border-r-0 bg-white/25" style={{ left: `${G.x - 3.4}rem`, top: `${G.y + 2}rem`, borderColor: INK }} />}

      <div className="absolute z-[8]" style={{ left: `${G.x}rem`, top: `${top}rem`, width: `${G.w}rem`, height: `${height}rem` }}>
        <Layers drink={drink} radius={radius} clip={clip} />
        {drink.glass === 'tumbler' ? (
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0 L8 100 L92 100 L100 0" fill="none" stroke={INK} strokeWidth="4" vectorEffect="non-scaling-stroke" />
          </svg>
        ) : (
          <span className="absolute inset-0 border-4" style={{ borderColor: INK, borderRadius: radius }} />
        )}
        {drink.glass === 'mason' && (
          <span className="absolute inset-x-[.3rem] top-[.2rem] h-[1.6rem]" style={{ borderBottom: B, background: `repeating-linear-gradient(170deg,#0000 0 .35rem,${INK}55 .35rem .5rem)` }} />
        )}
      </div>

      {drink.glass === 'bowl' && <>
        <span className="absolute z-[8] h-[1.1rem] w-24 rounded-[.3rem] border-4 bg-white/70" style={{ left: `${G.x + G.w / 2 - 3}rem`, top: '44.9rem', borderColor: INK }} />
        {/* bamboo whisk resting on the counter */}
        <svg viewBox="0 0 60 100" className="absolute z-[9] w-[4.2rem] overflow-visible" style={{ left: '66rem', top: '39.15rem' }}>
          <path d="M22 4 h16 v34 h-16z" fill="#d8b977" stroke={INK} strokeWidth="4" />
          <path d="M22 18 h16" stroke={INK} strokeWidth="3" />
          <path d="M20 38 h20 l12 54 h-44z" fill="#e8d6a2" stroke={INK} strokeWidth="4" />
          {[14, 22, 30, 38, 46].map(x => <path key={x} d={`M30 42 L${x} 90`} stroke="#b89a5a" strokeWidth="2" />)}
          <ellipse cx="30" cy="96" rx="26" ry="5" fill="#fffdf8" stroke={INK} strokeWidth="4" />
        </svg>
      </>}

      {drink.layers.slice().reverse().map(([label], i) => {
        const y = top + 1.6 + i * lh + lh / 2;
        return (
          <span key={label}>
            <span className="absolute z-[9] w-8 border-t-2" style={{ left: `${labelX - 1}rem`, top: `${y - 0.1}rem`, borderColor: INK }} />
            <span className={`${hand.className} absolute z-[9] whitespace-nowrap text-[1.35rem] font-bold leading-none text-[#23661a]`} style={{ left: `${labelX + 1.3}rem`, top: `${y - 0.85}rem` }}>{label}</span>
          </span>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function SkillsPantry({ inWall = false }: { inWall?: boolean }) {
  const [role, setRole] = useState<Role>('a');
  const drink = DRINKS[role];
  const served = SERVED.filter(p => inOrder(p.roles, role)).slice(0, 2);
  let k = 0;

  return (
    <section
      aria-labelledby="pantry-title"
      className={`relative overflow-hidden ${inWall ? 'flex h-full items-center' : 'border-t border-[var(--border)]'}`}
      style={{ background: 'repeating-linear-gradient(90deg,#d9b98e 0 3.6rem,#c9a77a 3.6rem 3.75rem,#dcbf96 3.75rem 7.35rem,#c9a77a 7.35rem 7.5rem)' }}
    >
      {/* 4rem clears the fixed site nav */}
      <div className={`relative mx-auto h-[56.25rem] w-[90rem] max-w-full ${inWall ? '' : 'mt-16'}`}>
        <NightShade className="z-[12]" />
        <div data-pantry-title className="absolute left-[6rem] top-[3.2rem] z-10">
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#77726a]">skills</p>
          <h2 id="pantry-title" className="mt-2 font-[family-name:var(--font-display)] text-[3.6rem] font-bold italic leading-none text-[#23661a]">the pantry</h2>
        </div>

        {/* chalkboard menu = the order picker */}
        <nav aria-label="pick a role" className="absolute left-[5rem] top-[16rem] z-20 w-[19rem] border-[0.7rem] border-[#9a6d43] bg-[#2f3a2c] px-[1.3rem] pb-[1.1rem] pt-4 text-[#f3efe3] shadow-[0_.5rem_1rem_#0003]">
          <p className={`${hand.className} mb-2 text-center text-[1.9rem] font-bold leading-none`}>~ menu ~</p>
          {(Object.keys(DRINKS) as Role[]).map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              aria-pressed={role === r}
              className={`${hand.className} block w-full cursor-pointer border-b-2 border-dashed border-[#f3efe333] py-[0.45rem] text-left text-[1.65rem] leading-none transition-colors hover:text-[#c8dcb0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8dcb0] ${role === r ? 'font-bold text-[#c8dcb0]' : 'font-medium'}`}
            >
              {role === r ? '→ ' : ''}{DRINKS[r].name}
            </button>
          ))}
        </nav>

        {/* shelves */}
        {SHELVES.map((row, i) => {
          const top = 2.6 + i * 9.4;
          return (
            <div key={i}>
              <span aria-hidden="true" className="absolute left-[30rem] right-[4rem] z-[2] h-4 rounded-[.25rem] bg-[#9a6d43]" style={{ top: `${top + 7.8}rem`, border: B }} />
              <ul data-pantry-shelf className="absolute left-[31rem] right-[5rem] z-[2] flex h-[7.8rem] items-end justify-between" style={{ top: `${top}rem` }}>
                {row.map(s => {
                  const [shape, w, h] = MIX[(k++) % MIX.length];
                  return <Container key={s.name} skill={s} shape={shape} w={w} h={h} hit={inOrder(s.roles, role)} />;
                })}
              </ul>
            </div>
          );
        })}

        {/* counter: butcher block top, green tile front */}
        <div aria-hidden="true" className="absolute bottom-0 left-[28.5rem] top-[46rem] z-[3]" style={{ right: 'calc((100% - 100vw) / 2)' }}>
          <div className="h-[1.4rem] bg-[linear-gradient(#ecd3a6,#d9b47e)]" style={{ borderTop: B, borderBottom: B }} />
          <div className="absolute inset-x-0 bottom-0 top-[1.4rem]" style={{ borderLeft: B, background: 'repeating-linear-gradient(90deg,#3f6330 0 .18rem,#0000 .18rem 2.4rem),linear-gradient(#ffffff26,#0000 45%) 0 0/2.4rem 2.4rem,repeating-linear-gradient(#3f6330 0 .18rem,#6f9a57 .18rem 2.4rem)' }} />
        </div>

        <DrinkOnCounter drink={drink} />
        <p className="sr-only" aria-live="polite">{drink.name}: {drink.layers.map(l => l[0]).join(', ')}</p>

        {/* see it in practice */}
        <div className="absolute left-[61rem] top-[31.6rem] z-[6]">
          <p className={`${hand.className} text-[1.4rem] text-[#b0542e]`}>see it in practice ↓</p>
          <div className="mt-3 flex gap-[1.1rem]">
            {served.map((p, i) => (
              <Link
                key={p.name}
                href={p.href}
                className="group relative block w-[12rem] bg-[#fffdf8] px-[0.8rem] pb-[0.7rem] pt-[0.6rem] shadow-[0_.35rem_.8rem_rgba(60,45,20,.2)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#23661a]"
                style={{ rotate: `${i ? 2 : -2}deg` }}
              >
                <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-[4deg] bg-[#8fae6b99]" />
                <span className={`${hand.className} block text-[1.6rem] font-bold leading-none text-[#2b2a26]`}>{p.name}</span>
                <span aria-hidden="true" className={`${hand.className} absolute right-[0.7rem] top-[0.7rem] text-[1.1rem] font-bold text-[#b0542e] transition-transform group-hover:translate-x-1`}>→</span>
                <span className="mt-[0.35rem] block text-[0.72rem] font-bold text-[#23661a]">
                  {p.skills.filter(n => inOrder(SKILLS.find(s => s.name === n)?.roles ?? '', role)).slice(0, 3).join(' · ')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
