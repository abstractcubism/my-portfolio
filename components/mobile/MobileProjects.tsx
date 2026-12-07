import Image from 'next/image';
import Link from 'next/link';
import { FaArrowDown, FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { PROJECTS, type Project } from '@/lib/projects';
import { hand } from '@/components/homepage/handFont';
import s from './CafeMobile.module.css';

const PROJECT_DISPLAY: Record<string, { photo: string; note: string }> = {
  reroot: { photo: '/projects/reroot.jpg', note: 'Top 5 at Techstart 2026' },
  'Portfolio Website': { photo: '/projects/portfolio.jpg', note: 'Next.js, GSAP & Tailwind' },
};

const projects = PROJECTS.filter(project => !project.comingSoon);
const featured = projects.find(project => project.title === 'reroot');

function ProjectPhoto({ project }: { project: Project }) {
  const src = PROJECT_DISPLAY[project.title]?.photo ?? project.images[0];
  if (!src) return null;

  return (
    <figure className={s.polaroid}>
      <div className={s.photo}>
        <Image
          src={src}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(max-width: 39rem) 80vw, 30rem"
          className="object-cover object-top"
        />
      </div>
      <figcaption className={`${hand.className} px-1 pt-1 text-xl leading-tight`}>
        {project.title}
      </figcaption>
    </figure>
  );
}

export function MobileProjectsMenu({ onHome = false }: { onHome?: boolean }) {
  const Heading = onHome ? 'h2' : 'h1';
  const Arrow = onHome ? FaArrowRight : FaArrowDown;
  const id = onHome ? 'mobile-home-projects' : 'mobile-projects';
  const menu = onHome && featured
    ? [featured, ...projects.filter(project => project !== featured)]
    : projects;

  return (
    <section aria-labelledby={id} className={`${s.pageWidth} desktop:hidden ${onHome ? 'pt-9' : 'pb-7 pt-24'}`}>
      <div className={s.board}>
        <Heading id={id} className={s.title}>projects</Heading>
        {onHome && featured && (
          <div className="mx-auto mb-5 mt-6 max-w-sm">
            <ProjectPhoto project={featured} />
          </div>
        )}
        <ul className={s.menuList}>
          {menu.map(project => (
            <li key={project.number}>
              <Link
                className={s.menuLink}
                href={`${onHome ? '/projects' : ''}#project-${project.number}`}
              >
                <strong>{project.title}</strong>
                <small>{PROJECT_DISPLAY[project.title]?.note ?? project.tags.slice(0, 3).join(', ')}</small>
                <span aria-hidden="true"><Arrow size={13} /></span>
              </Link>
            </li>
          ))}
        </ul>
        {onHome && (
          <Link href="/projects" className="mt-2 inline-flex min-h-11 items-center gap-2 font-mono text-xs text-[#d6e7ae] underline underline-offset-4">
            all projects <FaArrowRight aria-hidden="true" size={12} />
          </Link>
        )}
      </div>
    </section>
  );
}

export function MobileProjectCard({ project }: { project: Project }) {
  return (
    <div className={`${s.pageWidth} mb-9 space-y-4 desktop:hidden`}>
      <article className={s.receipt}>
        <h2 className={s.corkTitle}>{project.title}</h2>
        <p className="mt-3 text-sm leading-relaxed">{project.description}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#604f3f]">{project.details}</p>
        {project.tags.length > 0 && (
          <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map(tag => (
              <li key={tag} className="rounded-full border border-[#8b9376] px-2 py-0.5 font-mono text-[0.7rem] text-[#33462b]">{tag}</li>
            ))}
          </ul>
        )}
        {(project.github || project.live) && (
          <div className="mt-4 flex flex-wrap gap-x-5 border-t border-dashed border-[#ad987d] pt-2 font-mono text-xs text-[#355233]">
            {project.github && (
              <a className={s.contactLink} href={project.github} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> GitHub
              </a>
            )}
            {project.live && (
              <a className={s.contactLink} href={project.live} target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt aria-hidden="true" /> Live site
              </a>
            )}
          </div>
        )}
        {project.video && (
          <details className="mt-2 border-t border-dashed border-[#ad987d] font-mono text-xs text-[#355233]">
            <summary className="cursor-pointer py-3 underline">Watch the demo</summary>
            <video
              aria-label={`${project.title} demo`}
              src={project.video}
              poster={PROJECT_DISPLAY[project.title]?.photo}
              controls
              playsInline
              preload="none"
              className="w-full rounded-sm"
            >
              <a href={project.video}>Open the demo video</a>
            </video>
          </details>
        )}
      </article>
      <ProjectPhoto project={project} />
    </div>
  );
}
