'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/lib/projects';
import s from './projects.module.css';

const TONES = ['', s.cream, s.green, s.cream, ''];

/** One project, one full-height section. Its clip plays only while it is on screen. */
export default function ProjectSection({ project, index, font }: { project: Project; index: number; font: string }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  // sections are visible in the server HTML; only ones still below the fold get hidden to slide in
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && el.getBoundingClientRect().top > window.innerHeight) setWaiting(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setWaiting(false);
          if (!calm) video.current?.play().catch(() => {});
        } else video.current?.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id={`project-${project.number}`}
      className={`${s.story} ${TONES[index % TONES.length]} ${index % 2 ? s.flip : ''} ${waiting ? s.wait : ''}`}
    >
      <div className={s.storyIn}>
        <div className={s.shots}>
          <div className={s.big}>
            <video ref={video} src={project.clip!.src} poster={project.clip!.poster} muted loop playsInline preload="none" aria-label={`${project.title} clip`} />
          </div>
          {project.photo && (
            <div className={s.extra}>
              <Image src={project.photo.src} alt={project.photo.alt} width={640} height={480} />
            </div>
          )}
        </div>
        <div className={s.words}>
          <p className={s.name}>{project.title}</p>
          <h2 className={font}>{project.headline}</h2>
          <p className={s.details}>{project.details}</p>
          <p className={s.stack}>{project.tags.join(', ')}</p>
          {project.github && (
            <a className={s.cta} href={project.github} target="_blank" rel="noopener noreferrer">
              See the {project.title} code
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
