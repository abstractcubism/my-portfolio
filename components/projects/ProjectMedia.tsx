import Image from 'next/image';
import type { Project } from '@/lib/projects';

/** What goes in a project's 16:9 frame: demo video, screenshot, "coming soon" terminal, or a placeholder. */
export default function ProjectMedia({ project }: { project: Project }) {
  return project.video ? (
    <video
      src={project.video}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 w-full h-full object-cover"
    />
  ) : project.images?.[0] ? (
    <Image
      src={project.images[0]}
      alt={project.title}
      fill
      className="object-cover"
    />
  ) : project.comingSoon ? (
    /* ── Coming soon: terminal mockup (matches LoadAnimation style) ── */
    <div className="absolute inset-0 flex flex-col bg-[var(--background)]">
      {/* Title bar — identical to LoadAnimation */}
      <div
        className="flex items-center gap-2 px-4 h-9 border-b border-[var(--border)] shrink-0"
        style={{ background: 'oklch(0.93 0.016 85)' }}
      >
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-auto font-mono text-xs text-[var(--muted-foreground)] tracking-wide">
          leah@portfolio ~
        </span>
      </div>
      {/* Terminal body */}
      <div className="flex-1 px-5 py-5 font-mono text-[0.8125rem] leading-6 bg-[var(--background)]">
        {[
          '* context loaded',
          '* dependencies resolved',
          '* vibes immaculate',
        ].map((line, i) => (
          <div key={i} style={{ color: 'var(--muted-foreground)' }}>{line}</div>
        ))}
        <div className="flex items-center" style={{ color: 'var(--foreground)' }}>
          <span>* cooking something up...</span>
          <span
            className="inline-block ml-px animate-pulse"
            style={{ width: 7, height: 14, background: 'var(--color-accent)' }}
          />
        </div>
      </div>
    </div>
  ) : (
    /* ── Placeholder: browser-chrome mockup ── */
    <div className="absolute inset-0 flex flex-col bg-[var(--background)]">
      {/* Chrome bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)] shrink-0">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((d) => (
            <div
              key={d}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: 'var(--border)' }}
            />
          ))}
        </div>
        <div
          className="flex-1 h-4 rounded-full mx-4 opacity-30"
          style={{ background: 'var(--border)' }}
        />
      </div>

      {/* Body */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, color-mix(in oklch, var(--foreground) 12%, transparent) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            opacity: 0.4,
          }}
        />
        {/* Project name watermark */}
        <div className="relative text-center select-none px-8 space-y-3">
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.6rem, 4.5vw, 3.5rem)',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              color: 'var(--foreground)',
              opacity: 0.07,
            }}
          >
            {project.title}
          </p>
          <p
            className="font-mono text-[0.5625rem] tracking-widest uppercase"
            style={{ color: 'var(--muted-foreground)', opacity: 0.4 }}
          >
            demo · preview
          </p>
        </div>
      </div>
    </div>
  );
}
