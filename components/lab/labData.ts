import { PROJECTS, type Project } from '@/lib/projects';

// Preview images for the mockups (stills from the reroot demo + a site screenshot).
const PREVIEWS: Record<string, string> = {
  'Portfolio Website': '/projects/portfolio.jpg',
  reroot: '/projects/reroot.jpg',
};

export type LabProject = Project & { preview: string | null };

// reroot first, per the design critique.
export const LAB_PROJECTS: LabProject[] = [...PROJECTS]
  .sort((a, b) => (a.title === 'reroot' ? -1 : b.title === 'reroot' ? 1 : 0))
  .map((p, i) => ({ ...p, number: String(i + 1).padStart(2, '0'), preview: PREVIEWS[p.title] ?? null }));
