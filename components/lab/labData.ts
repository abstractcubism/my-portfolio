import { PROJECTS, type Project } from '@/lib/projects';

export type LabProject = Project & {
  preview: string | null;
  /** one-line outcome, used as the "total" / "result" in several mockups */
  result: string;
  /** short handwritten-style margin notes */
  notes: string[];
};

const EXTRA: Record<string, { result: string; notes: string[] }> = {
  reroot: {
    result: 'top 5 @ techstart 2026',
    notes: ['47.9% of students report roommate conflict!', 'AI ranks matches on budget + lifestyle', 'built solo in a team of 4'],
  },
  'Portfolio Website': {
    result: "you're looking at it",
    notes: ['ASCII cube is rendered live', 'GSAP everything', 'terminal boot intro'],
  },
  'DJ Y': {
    result: 'MCP server, summer 2026',
    notes: ['two-hop recs = friends of friends for songs', 'familiarity buckets: safe → deep cuts', 'talks to Spotify + Last.fm'],
  },
  'OIT Walk-in Tracker': {
    result: 'in use at Rutgers OIT',
    notes: ['handles walk-in intake', 'reporting for the help desk', 'built for my own job :)'],
  },
};

/** Real projects only (no "Coming Soon"), with mockup extras. */
export const LAB: LabProject[] = PROJECTS.filter((p) => !p.comingSoon).map((p) => ({
  ...p,
  preview: p.images[0] ?? null,
  result: EXTRA[p.title]?.result ?? '',
  notes: EXTRA[p.title]?.notes ?? [],
}));

export const slug = (p: Project) => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
