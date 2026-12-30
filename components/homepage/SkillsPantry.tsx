'use client';

import { useState, type ReactNode } from 'react';
import type { IconType } from 'react-icons';
import {
  SiPython, SiPostgresql, SiTypescript, SiJavascript, SiOpenjdk, SiC, SiR,
  SiPandas, SiScikitlearn, SiGit, SiDocker, SiReact, SiNextdotjs,
  SiTailwindcss, SiGreensock, SiSupabase, SiStripe, SiClerk, SiFlask,
} from 'react-icons/si';
import { hand } from './handFont';

/**
 * "the loyalty card": desktop skills section. Two café punch cards hold every
 * skill as an icon punch. Picking a role fills in the punches it uses.
 * Phones keep the plain list in HeroTechStack.
 */

type Role = 'd' | 'a' | 's';
type Group = 'lang' | 'data' | 'ai' | 'web' | 'ops';
type Skill = { name: string; group: Group; roles: string; icon: ReactNode };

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

const ROLES: { key: Role; label: string }[] = [
  { key: 'd', label: 'data scientist' },
  { key: 'a', label: 'ai engineer' },
  { key: 's', label: 'software engineer' },
];

const CARDS: { title: string; groups: Group[]; stamp: string }[] = [
  { title: 'languages & data', groups: ['lang', 'data'], stamp: 'stamp 11' },
  { title: 'ai & tools', groups: ['ai', 'ops'], stamp: 'stamp 12' },
  { title: 'web', groups: ['web'], stamp: 'stamp 13' },
];

export default function SkillsPantry() {
  const [role, setRole] = useState<Role>('d');
  const label = ROLES.find((r) => r.key === role)?.label ?? '';
  const count = SKILLS.filter((s) => s.roles.includes(role)).length;

  return (
    <section data-night-surface="pantry" aria-labelledby="skills-heading" className="relative mx-auto grid h-[100svh] max-h-[100svh] w-full max-w-[90rem] grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] items-center gap-[3rem] overflow-hidden px-[6rem] pb-[1.2rem] pt-[clamp(4.5rem,9vh,6rem)]">
      <div>
        <p className="font-mono text-[0.95rem] tracking-[0.2em] text-[#77726a]">skills</p>
        <h2 id="skills-heading" className="mt-[1rem] font-serif text-[4.2rem] italic leading-[1] text-[#2a6418]">the loyalty card</h2>
        <p className={`${hand.className} mt-[1.2rem] text-[1.5rem] leading-snug text-[#b0542e]`}>
          pick a role to fill its punches.
        </p>
        <div role="group" aria-label="role" className="mt-[2rem] flex flex-wrap gap-[0.8rem]">
          {ROLES.map((r) => (
            <button
              key={r.key}
              type="button"
              aria-pressed={role === r.key}
              onClick={() => setRole(r.key)}
              className={`${hand.className} rounded-[0.3rem] border-2 px-[1.1rem] py-[0.4rem] text-[1.25rem] transition-transform ${
                role === r.key
                  ? 'rotate-[-2deg] border-[#4f7a3a] bg-[#4f7a3a] text-[#fffdf8]'
                  : 'border-dashed border-[#6f8f52] bg-[#fffdf8] text-[#2b2a26] hover:rotate-[1deg]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{label}: {count} skills</p>
      </div>

      <div className="flex min-h-0 flex-col gap-[1.2rem]">
        {CARDS.map((card, ci) => {
          const items = SKILLS.filter((s) => card.groups.includes(s.group));
          return (
            <div
              key={card.title}
              className="border-[0.25rem] border-[#2b2a26] rounded-[1rem] bg-[#e8d9b8] px-[1.4rem] pb-[0.9rem] pt-[0.9rem] shadow-[0.5rem_0.6rem_0_#2b2a26]"
              style={{ transform: `rotate(${ci === 0 ? '-0.8deg' : '0.9deg'})` }}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-[clamp(1.4rem,3.2vh,1.8rem)] italic font-bold text-[#2a6418]">{card.title}</h3>
                <span className={`${hand.className} text-right text-[1.1rem] leading-tight text-[#b0542e]`}>
                  {card.stamp}<br />get a new hire free
                </span>
              </div>
              <ul className="mt-[0.5rem] grid grid-cols-6 gap-x-[0.5rem] gap-y-[0.4rem]">
                {items.map((s) => {
                  const on = s.roles.includes(role);
                  return (
                    <li key={s.name} className="flex flex-col items-center text-center">
                      <span
                        className={`flex h-[clamp(2.2rem,4.2vh,3.2rem)] w-[clamp(2.2rem,4.2vh,3.2rem)] items-center justify-center rounded-full border-[0.2rem] transition-colors ${
                          on ? 'border-[#2a6418] bg-[#2a6418] text-[#fffdf8]' : 'border-dashed border-[#a89c7e] text-[#a89c7e]'
                        }`}
                      >
                        <span className="h-[55%] w-[55%] [&>svg]:h-full [&>svg]:w-full">{s.icon}</span>
                      </span>
                      <span className="mt-[0.1rem] text-[clamp(0.62rem,1.1vh,0.74rem)] leading-tight text-[#2b2a26]">{s.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
