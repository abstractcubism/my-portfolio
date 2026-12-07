import { Caveat } from 'next/font/google';
import { FaGithub } from 'react-icons/fa';
import {
  GITHUB_LOGIN,
  getContributions,
  level,
  summarize,
  type ContributionDay,
  type Contributions,
} from '@/lib/github';

const hand = Caveat({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });

const INK = 'oklch(0.44 0.13 140)';
const PAPER = '#fffdf8';
const PEN = '#b0542e';
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const fmt = (date: string) => {
  const [, m, d] = date.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
};
/** stable pseudo-random per date, so stamps wobble the same way every render */
const jitter = (date: string, salt = 0) => {
  let h = salt;
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((h >>> 0) % 1000) / 1000;
};

/** Sunday-first weeks, padded with nulls before the first day. */
function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  const pad = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
  let week: (ContributionDay | null)[] = Array(pad).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
}

/** On phones, only the most recent weeks fit. */
const PHONE_WEEKS = 18;

export default async function GitHubActivity() {
  const data = await getContributions();
  if (!data || data.days.length === 0) return null;
  const stats = summarize(data);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="snap-section relative overflow-hidden bg-[var(--background)] px-6 pt-24 pb-10"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.18em] text-[var(--color-accent)]">
              GITHUB · LAST 12 MONTHS
            </p>
            <h2
              id="github-heading"
              className="mt-2 leading-[0.95] text-[var(--foreground)]"
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
              }}
            >
              {data.total.toLocaleString('en-US')} contributions &amp; counting
            </h2>
          </div>
          <a
            href={`https://github.com/${GITHUB_LOGIN}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-wide text-[var(--muted-foreground)] transition-colors hover:text-[var(--color-accent)]"
          >
            <FaGithub className="h-[0.9rem] w-[0.9rem]" />@{GITHUB_LOGIN}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </header>

        <p className="sr-only">
          {data.total} contributions on GitHub in the last year across {stats.activeDays} days. Busiest day was{' '}
          {fmt(stats.best.date)} with {stats.best.count}. Longest streak: {stats.longest} days.
        </p>

        <div aria-hidden="true">
          <Notebook data={data} stats={stats} />
        </div>
      </div>
    </section>
  );
}

type Props = { data: Contributions; stats: ReturnType<typeof summarize> };

function Tape({ className = '', rotate = -4 }: { className?: string; rotate?: number }) {
  return (
    <span
      className={`absolute h-[1.1rem] w-[3.6rem] bg-[var(--color-accent)]/25 ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    />
  );
}

function monthLabels(weeks: (ContributionDay | null)[][]) {
  const out: { i: number; m: string }[] = [];
  let last = '';
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    if (!first) return;
    const m = first.date.slice(5, 7);
    if (m !== last && first.date.slice(8) <= '07') out.push({ i, m: MONTHS[Number(m) - 1] });
    last = m;
  });
  return out;
}

/* ───────────────────────── notebook page: highlighter squares on graph paper ───────────────────────── */

function Notebook({ data, stats }: Props) {
  const weeks = toWeeks(data.days);
  const max = stats.best.count;
  const labels = monthLabels(weeks);
  const cut = weeks.length - PHONE_WEEKS;
  const bestWeek = weeks.findIndex(w => w.some(d => d?.date === stats.best.date));
  const bestPct = ((bestWeek + 0.5) / weeks.length) * 100;

  return (
    <div className="relative mx-auto w-full rotate-[0.5deg]">
      <Tape className="-top-[0.6rem] left-1/2 -translate-x-1/2" rotate={-3} />
      <div
        className="relative overflow-hidden rounded-[0.2rem] pl-[clamp(2.4rem,6vw,4.5rem)] pr-[clamp(1rem,3vw,2rem)] pt-16 pb-7 text-[#1a1a1a] shadow-[0_0.3rem_1.2rem_rgba(60,45,20,0.13)]"
        style={{
          background: `${PAPER}`,
          backgroundImage:
            'linear-gradient(rgba(70,110,160,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(70,110,160,0.09) 1px, transparent 1px)',
          backgroundSize: '1rem 1rem',
        }}
      >
        {/* margin rule + binder holes */}
        <span className="absolute inset-y-0 left-[clamp(1.6rem,4.5vw,3.4rem)] w-px bg-[#d9806a]/50" />
        {[18, 50, 82].map(t => (
          <span key={t} className="absolute left-[0.7rem] h-[0.9rem] w-[0.9rem] rounded-full bg-[var(--background)] shadow-[inset_0_0.1rem_0.2rem_rgba(0,0,0,0.15)]" style={{ top: `${t}%` }} />
        ))}

        <span className={`${hand.className} absolute top-4 text-[1.6rem] leading-none`} style={{ left: 'clamp(2.4rem,6vw,4.5rem)' }}>
          commit log, {data.days[0].date.slice(0, 4)}–{data.days.at(-1)!.date.slice(0, 4)}
        </span>

        <div className="relative">
          {/* annotation pointing at the busiest week (desktop only) */}
          <span
            className={`${hand.className} absolute -top-[2.6rem] hidden whitespace-nowrap text-[1.35rem] leading-none sm:block`}
            style={{ color: PEN, ...(bestPct > 60 ? { right: `${100 - bestPct}%` } : { left: `${bestPct}%` }) }}
          >
            {bestPct > 60 ? `${stats.best.count} in one day! ↘` : `↙ ${stats.best.count} in one day!`}
          </span>

          <div className={`${hand.className} relative mb-1 hidden h-[1.2rem] text-[1rem] text-[#5f5b53] sm:block`}>
            {labels.map(({ i, m }) => (
              <span key={i} className="absolute" style={{ left: `${(i / weeks.length) * 100}%` }}>
                {m}
              </span>
            ))}
          </div>
          <div className="flex justify-between gap-[0.2rem]">
            {weeks.map((w, wi) => (
              <div key={wi} className={`grid grid-rows-7 gap-[0.2rem] ${wi < cut ? 'hidden sm:grid' : ''}`}>
                {w.map((d, di) => {
                  if (!d) return <span key={di} className="h-[0.8rem] w-[0.8rem]" />;
                  const lv = level(d.count, max);
                  return (
                    <span
                      key={di}
                      title={`${d.count || 'no'} commit${d.count === 1 ? '' : 's'} · ${fmt(d.date)}`}
                      className="h-[0.8rem] w-[0.8rem]"
                      style={
                        lv === 0
                          ? { border: '1px solid rgba(26,26,26,0.08)' }
                          : {
                              background: INK,
                              opacity: [0, 0.3, 0.5, 0.72, 0.95][lv],
                              mixBlendMode: 'multiply',
                              borderRadius: `${0.08 + jitter(d.date) * 0.15}rem ${0.2 - jitter(d.date, 4) * 0.12}rem`,
                              transform: `rotate(${jitter(d.date, 2) * 10 - 5}deg) scale(${1 + jitter(d.date, 6) * 0.15})`,
                            }
                      }
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className={`${hand.className} mt-7 flex flex-wrap gap-x-10 gap-y-1 text-[1.35rem] leading-tight`}>
          <span>✓ {stats.activeDays} days with commits</span>
          <span>✓ longest streak: {stats.longest} days</span>
          <span style={{ color: PEN }}>✓ favorite day to ship: {stats.favWeekday.slice(0, -1)}</span>
        </div>
      </div>
    </div>
  );
}
