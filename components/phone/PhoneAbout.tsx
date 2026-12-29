'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { hand } from '@/components/homepage/handFont';
import { INTERESTS } from '@/components/about/AboutInterests';
import { STACK } from '@/components/about/AboutTechStack';
import { EDUCATION, EXPERIENCE } from '@/lib/aboutHistory';
import PhoneProjects from '@/components/phone/PhoneProjects';
import type { ContributionDay } from '@/lib/github';
import s from './phone.module.css';

const TABS = [
  { id: 'me', label: 'about', bg: '#e8dcc4' },
  { id: 'projects', label: 'projects', bg: '#cfe6d6' },
  { id: 'shifts', label: 'experience', bg: '#c8dcb0' },
  { id: 'school', label: 'education', bg: '#f3cf93' },
  { id: 'pantry', label: 'skills', bg: '#f6c6b5' },
  { id: 'off', label: 'interests', bg: '#d9e3f0' },
] as const;
type TabId = (typeof TABS)[number]['id'];

/** "September 2026 – Present" → "sep 26 –" */
const shortDate = (d: string) =>
  d
    .toLowerCase()
    .replace(/present/g, '')
    .replace(/\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/g, m => m.slice(0, 3))
    .replace(/\b20(\d\d)\b/g, '$1')
    .trim();

const PX = ['#2c3d27', '#5f8a3c', '#7fb04d', '#a6d36a', '#d6f59a'];
const level = (c: number, max: number) => {
  if (c <= 0) return 0;
  const r = c / Math.max(max, 1);
  return r <= 0.15 ? 1 : r <= 0.4 ? 2 : r <= 0.7 ? 3 : 4;
};

/** last ~6 months of GitHub contributions, same data as the espresso machine screen */
function BrewLog() {
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let alive = true;
    fetch('/api/github')
      .then(r => (r.ok ? r.json() : null))
      .then((d: { total: number; days: ContributionDay[] } | null) => {
        if (!alive || !d) return;
        setDays(d.days);
        setTotal(d.total);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  if (!days?.length) return null;
  // start on a Sunday so each column is one week
  let recent = days.slice(-26 * 7);
  const first = new Date(recent[0].date + 'T00:00:00').getDay();
  recent = recent.slice((7 - first) % 7);
  const max = Math.max(...recent.map(d => d.count), 1);
  return (
    <a className={s.brew} href="https://github.com/abstractcubism" target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
      <span className={s.brewTop}>
        <span>WHAT I&apos;VE BEEN BREWING</span>
        <span>{total} commits · 12 mo</span>
      </span>
      <span className={s.brewGrid} aria-label={`${total} GitHub contributions in the last year`} role="img">
        {recent.map(d => (
          <i key={d.date} style={{ background: PX[level(d.count, max)] }} />
        ))}
      </span>
    </a>
  );
}

function Me() {
  return (
    <>
      <div className={s.me}>
        <div className={s.mePhoto}>
          <Image src="/headshot.jpg" alt="Leah Hamilton" fill sizes="7.2rem" style={{ objectFit: 'cover', objectPosition: '50% 25%' }} />
        </div>
        <div>
          <h2 className={s.h1} style={{ fontSize: '2.2rem' }}>
            hi, i&apos;m leah
          </h2>
          <p className={s.meText}>
            senior at rutgers studying cs and business analytics &amp; it, and an ai &amp; enterprise data analytics co-op at macy&apos;s. i love
            solving puzzles with code, and my work blends creativity with function.
          </p>
        </div>
      </div>
      <div className={s.facts}>
        <div>
          <b className={s.hand}>{EXPERIENCE.length}</b>
          <span>roles held</span>
        </div>
        <div>
          <b className={s.hand}>200+</b>
          <span>merchants served</span>
        </div>
        <div>
          <b className={s.hand}>&apos;27</b>
          <span>graduating</span>
        </div>
      </div>
      <BrewLog />
      <div className={s.say}>
        <a className={s.inkBtn} href="mailto:leahhamiltonjobs@gmail.com">
          <HiOutlineMail aria-hidden="true" /> say hi
        </a>
        <a className={s.lineBtn} href="https://www.linkedin.com/in/leahhami" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        <a className={s.lineBtn} href="https://github.com/abstractcubism" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
      </div>
    </>
  );
}

/** phone-only: co-ops and internships folded into one row per job, fewer rows to scroll */
const PHONE_EXPERIENCE: typeof EXPERIENCE = [
  { ...EXPERIENCE[0], date: 'June 2026 – Present', role: 'AI & Enterprise Data Analytics', bullets: [...EXPERIENCE[0].bullets, ...EXPERIENCE[1].bullets] },
  EXPERIENCE[2],
  { ...EXPERIENCE[3], date: 'June 2025 – May 2026', role: 'AI Engineer & AI Technician', bullets: [...EXPERIENCE[3].bullets, ...EXPERIENCE[4].bullets] },
  ...EXPERIENCE.slice(5),
];

/** phone education: one diploma card per school, the Rutgers R on its own card */
function Education() {
  return (
    <>
      <div className={s.sheetHd}>
        <b className={s.hand}>education</b>
      </div>
      {EDUCATION.map(e => {
        const rutgers = e.role.startsWith('Rutgers');
        return (
          <article key={e.role} className={s.eduCard}>
            <span className={s.eduStamp}>{e.date}</span>
            <div className={s.eduTop}>
              {rutgers && (
                <span className={s.eduLogo}>
                  <Image src="/logos/rutgers.png" alt="" fill sizes="3.6rem" style={{ objectFit: 'contain' }} />
                </span>
              )}
              <div>
                <span className={`${s.eduName} ${s.hand}`}>{rutgers ? 'rutgers' : e.org.toLowerCase()}</span>
                <span className={s.eduSub}>{rutgers ? 'business analytics & it + computer science' : e.role}</span>
              </div>
            </div>
            {e.note && <p className={s.eduNote}>{e.note}</p>}
            <div className={s.eduChips}>
              {e.bullets.map(b => (
                <span key={b} className={s.eduChip}>{b}</span>
              ))}
            </div>
          </article>
        );
      })}
    </>
  );
}

function Shifts({ list, title, open }: { list: typeof EXPERIENCE; title: string; open?: boolean }) {
  return (
    <>
      <div className={s.sheetHd}>
        <b className={s.hand}>{title}</b>
      </div>
      {list.map(j => (
        <div key={j.date + j.role} className={s.shift}>
          <span className={s.shiftDate}>{shortDate(j.date)}</span>
          <div>
            <span className={s.shiftRole}>{j.role}</span>
            <span className={`${s.shiftOrg} ${s.hand}`}>{j.org.toLowerCase()}</span>
            {j.note && <p className={s.shiftNote}>{j.note}</p>}
            {open ? (
              <ul className={s.shiftNote}>
                {j.bullets.map(b => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : (
              <p className={s.shiftNote}>{j.bullets[0]}</p>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

const JAR_COLORS = ['#c8dcb0', '#f3cf93', '#f6c6b5', '#d9e3f0', '#e8dcc4'];
function Pantry() {
  return (
    <>
      <div className={s.sheetHd}>
        <b className={s.hand}>skills</b>
        <span className={s.kick}>what i cook with</span>
      </div>
      {STACK.map((row, ri) => (
        <div key={row.category} className={s.jarRow}>
          <h4 className={s.hand}>{row.category}</h4>
          <div className={s.jars}>
            {row.items.map(item => (
              <span key={item} className={s.jar} style={{ background: JAR_COLORS[ri % JAR_COLORS.length] }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function OffTheClock() {
  return (
    <>
      <div className={s.sheetHd}>
        <b className={s.hand}>interests</b>
        <span className={s.kick}>stickers by me</span>
      </div>
      {INTERESTS.map(it => (
        <div key={it.id} className={s.fun}>
          <span className={s.funSticker}>
            <Image src={it.stickerSrc} alt="" fill sizes="3.4rem" style={{ objectFit: 'contain' }} />
          </span>
          <div>
            <b className={s.hand}>{it.title}</b>
            <p>{it.description}</p>
          </div>
        </div>
      ))}
    </>
  );
}

/** Phone about page: a binder with café tabs, one screen per tab. */
export default function PhoneAbout() {
  const [tab, setTab] = useState<TabId>('me');
  // deep link from the badge / jump row: /about?tab=projects
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    if (t && TABS.some(x => x.id === t)) setTab(t as TabId);
  }, []);
  return (
    <div className={s.page} style={{ '--hand': hand.style.fontFamily } as React.CSSProperties}>
      <div className={s.tabs} role="tablist" aria-label="about leah">
        {TABS.map(t => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`${s.tab} ${s.hand} ${tab === t.id ? s.tabOn : ''}`}
            style={{ background: t.bg }}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className={s.sheet} role="tabpanel" style={tab === 'me' ? { background: '#f1f6ea' } : undefined}>
        {tab === 'me' && <Me />}
        {tab === 'projects' && <PhoneProjects embedded />}
        {tab === 'shifts' && <Shifts list={PHONE_EXPERIENCE} title="experience" />}
        {tab === 'school' && <Education />}
        {tab === 'pantry' && <Pantry />}
        {tab === 'off' && <OffTheClock />}
      </div>
    </div>
  );
}
