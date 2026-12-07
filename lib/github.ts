export const GITHUB_LOGIN = 'abstractcubism';

export type ContributionDay = { date: string; count: number };
export type Contributions = { total: number; days: ContributionDay[] };

const DAY = 60 * 60 * 24;

/**
 * Last year of GitHub contributions, refreshed at most once a day.
 *
 * With GITHUB_TOKEN set (Vercel env var), this uses the GraphQL API, which is
 * the reliable path. Without it, it falls back to the public contributions
 * calendar that github.com renders for every profile. Either way, private
 * work only shows up if "Private contributions" is on in the GitHub profile
 * settings. Returns null if both fail, and the section hides itself.
 */
export async function getContributions(): Promise<Contributions | null> {
  const fixture = process.env.GITHUB_CONTRIB_FIXTURE;
  if (fixture && process.env.NODE_ENV !== 'production') {
    const fs = await import('node:fs/promises');
    return JSON.parse(await fs.readFile(fixture, 'utf8')) as Contributions;
  }

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    const viaApi = await fromGraphQL(token).catch(() => null);
    if (viaApi) return viaApi;
  }
  return fromProfileCalendar().catch(() => null);
}

async function fromGraphQL(token: string): Promise<Contributions | null> {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount } }
            }
          }
        }
      }`,
      variables: { login: GITHUB_LOGIN },
    }),
    next: { revalidate: DAY, tags: ['github-contributions'] },
  });
  if (!res.ok) return null;

  type Gql = {
    data?: { user?: { contributionsCollection: { contributionCalendar: {
      totalContributions: number;
      weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
    } } } };
  };
  const json = (await res.json()) as Gql;
  const cal = json.data?.user?.contributionsCollection.contributionCalendar;
  if (!cal) return null;

  return {
    total: cal.totalContributions,
    days: cal.weeks.flatMap(w =>
      w.contributionDays.map(d => ({ date: d.date, count: d.contributionCount })),
    ),
  };
}

/** Parses github.com/users/<login>/contributions (the profile heatmap HTML). */
async function fromProfileCalendar(): Promise<Contributions | null> {
  const res = await fetch(`https://github.com/users/${GITHUB_LOGIN}/contributions`, {
    headers: { 'User-Agent': 'portfolio-heatmap' },
    next: { revalidate: DAY, tags: ['github-contributions'] },
  });
  if (!res.ok) return null;
  const html = await res.text();

  // Each day is a <td data-date=".." id=".."> with a matching <tool-tip for="..">N contributions on ..</tool-tip>
  const tips = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([^<]*)</g)) {
    const n = parseInt(m[2].replace(/,/g, ''), 10);
    tips.set(m[1], Number.isNaN(n) ? 0 : n);
  }
  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="([^"]+)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (date) days.push({ date, count: (id && tips.get(id)) || 0 });
  }
  if (days.length < 300) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  const total = /([\d,]+)\s+contributions?\s+in the last year/.exec(html)?.[1];
  return {
    total: total ? parseInt(total.replace(/,/g, ''), 10) : days.reduce((s, d) => s + d.count, 0),
    days,
  };
}

/** Numbers worth writing in the margin. */
export function summarize({ days }: Contributions) {
  let longest = 0, run = 0, current = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // current streak: count back from today (today may still be empty)
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i !== days.length - 1) break;
  }
  const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);
  const activeDays = days.filter(d => d.count > 0).length;

  const byWeekday = [0, 0, 0, 0, 0, 0, 0];
  for (const d of days) byWeekday[new Date(d.date + 'T00:00:00Z').getUTCDay()] += d.count;
  const favWeekday = ['sundays', 'mondays', 'tuesdays', 'wednesdays', 'thursdays', 'fridays', 'saturdays'][
    byWeekday.indexOf(Math.max(...byWeekday))
  ];

  const byMonth = new Map<string, number>();
  for (const d of days) byMonth.set(d.date.slice(0, 7), (byMonth.get(d.date.slice(0, 7)) ?? 0) + d.count);

  return { longest, current, best, activeDays, favWeekday, byMonth };
}

/** 0–4 ink levels, relative to this year's busiest day. */
export function level(count: number, max: number) {
  if (count <= 0) return 0;
  const r = count / Math.max(max, 1);
  if (r <= 0.15) return 1;
  if (r <= 0.4) return 2;
  if (r <= 0.7) return 3;
  return 4;
}
