import { FaGithub } from 'react-icons/fa';

const GITHUB_LOGIN = 'abstractcubism';
// Phones show only the most recent weeks so squares stay a usable size
const MOBILE_WEEKS = 22;

type Day = { date: string; contributionCount: number };
type Calendar = { totalContributions: number; weeks: { contributionDays: Day[] }[] };

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

async function getCalendar(): Promise<Calendar | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_LOGIN } }),
      // Refresh once a day; the page is rebuilt in the background
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.user?.contributionsCollection?.contributionCalendar ?? null;
  } catch {
    return null;
  }
}

const LEVEL_BG = [
  'color-mix(in oklch, var(--foreground) 7%, transparent)',
  'color-mix(in oklch, var(--color-accent) 30%, transparent)',
  'color-mix(in oklch, var(--color-accent) 55%, transparent)',
  'color-mix(in oklch, var(--color-accent) 80%, transparent)',
  'var(--color-accent)',
];

function levelFor(count: number, max: number) {
  if (count === 0 || max === 0) return 0;
  return Math.min(4, Math.ceil((count / max) * 4));
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function GitHubActivity() {
  const calendar = await getCalendar();
  // Without a token or if GitHub is unreachable, leave the section out entirely
  if (!calendar) return null;

  const { weeks, totalContributions } = calendar;
  // Scale colors to the 95th percentile so one huge day doesn't wash out the rest
  const counts = weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)).filter((c) => c > 0).sort((a, b) => a - b);
  const max = counts.length ? counts[Math.floor((counts.length - 1) * 0.95)] : 0;
  const firstMobileWeek = Math.max(0, weeks.length - MOBILE_WEEKS);

  return (
    <section
      aria-labelledby="github-activity-heading"
      className="relative z-[5] border-t border-[var(--border)] bg-[var(--background)] px-6 py-16 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="github-activity-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              lineHeight: 1,
            }}
          >
            what i&apos;ve been building
          </h2>
          <a
            href={`https://github.com/${GITHUB_LOGIN}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted-foreground)] transition-colors duration-200 hover:text-[var(--color-accent)]"
          >
            <FaGithub className="h-3.5 w-3.5" /> view on github →
          </a>
        </div>

        <p className="mb-5 text-[15px] text-[var(--muted-foreground)]">
          <span className="font-semibold text-[var(--foreground)]">{totalContributions.toLocaleString('en-US')}</span>{' '}
          contributions in the last year
        </p>

        <div className="flex gap-[3px] md:justify-between" role="img" aria-label={`${totalContributions} GitHub contributions in the last year`}>
          {weeks.map((week, wi) => (
            <div
              key={week.contributionDays[0]?.date ?? wi}
              className={`flex flex-1 flex-col gap-[3px] ${wi < firstMobileWeek ? 'hidden md:flex' : ''}`}
            >
              {week.contributionDays.map((day) => (
                <div
                  key={day.date}
                  title={`${day.contributionCount} contribution${day.contributionCount === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                  className="aspect-square w-full rounded-[2px]"
                  style={{ background: LEVEL_BG[levelFor(day.contributionCount, max)] }}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
          less
          {LEVEL_BG.map((bg) => (
            <span key={bg} className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: bg }} />
          ))}
          more
        </div>
      </div>
    </section>
  );
}
