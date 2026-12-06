import type { Project } from '@/lib/projects';

/** Small disclosure badge for how AI was used while building a project. Renders nothing until labelled. */
export default function AiFlag({ p, className = '' }: { p: Pick<Project, 'ai' | 'aiNote'>; className?: string }) {
  if (!p.ai) return null;
  const assisted = p.ai === 'assisted';
  return (
    <span
      title={p.aiNote ?? (assisted ? 'AI tools assisted development' : 'built without AI coding tools')}
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[0.625rem] lowercase leading-none ${
        assisted ? 'border-amber-400/60 text-amber-500' : 'border-[var(--border)] text-[var(--muted-foreground)]'
      } ${className}`}
    >
      <span aria-hidden>{assisted ? '✦' : '○'}</span>
      {assisted ? 'ai-assisted' : 'no ai'}
    </span>
  );
}
