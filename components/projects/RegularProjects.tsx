import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { REGULAR } from '@/lib/projects';
import ProjectMedia from './ProjectMedia';

/** Everything that isn't highlighted: a compact card grid under the full-size sections. */
export default function RegularProjects() {
  return (
    <section
      id="more-projects"
      aria-labelledby="more-projects-title"
      className="relative z-[7] border-b border-[var(--border)] bg-[var(--background)] px-8 py-24 md:px-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="more-projects-title"
          className="mb-12"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(2.6rem, 5vw, 4.2rem)',
            lineHeight: 1,
            letterSpacing: '-0.03em',
          }}
        >
          more projects
        </h2>

        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {REGULAR.map((project) => (
            <li key={project.number} id={`project-${project.number}`} className="flex scroll-mt-24 flex-col">
              <div className="relative mb-5 overflow-hidden rounded-xl border border-[var(--border)]" style={{ aspectRatio: '16 / 9' }}>
                <ProjectMedia project={project} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.75rem', lineHeight: 1.1 }}>
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed">{project.description}</p>
              {!project.comingSoon && (
                <details className="mt-2 text-sm leading-relaxed">
                  <summary className="w-fit cursor-pointer font-mono text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]">
                    more about it
                  </summary>
                  <p className="mt-2 text-[var(--muted-foreground)]">{project.details}</p>
                </details>
              )}
              {project.tags.length > 0 && (
                <p className="mt-3 font-mono text-[0.6875rem] text-[var(--color-accent)]">{project.tags.join(' · ')}</p>
              )}
              {(project.github || project.live) && (
                <div className="mt-4 flex items-center gap-5 font-mono text-xs text-[var(--muted-foreground)]">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--foreground)]">
                      <FaGithub className="h-4 w-4" /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]">
                      <FaExternalLinkAlt className="h-3.5 w-3.5" /> Live site
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
