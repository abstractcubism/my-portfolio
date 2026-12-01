'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import { PROJECTS } from '@/lib/projects';

gsap.registerPlugin(ScrollTrigger);

// Placeholder entries stay on the Projects page only
const SHOWN = PROJECTS.filter((p) => !p.comingSoon);

export default function Projects() {
  const router     = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    // Horizontal pinned scroll on tablet/desktop only; phones get a plain stacked list
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const totalScroll = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const trackTween = gsap.to(track, {
        x: () => -totalScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalScroll()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 100, rotationX: 12, opacity: 0, scale: 0.92 },
          {
            y: 0,
            rotationX: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: trackTween,
              start: 'left 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="bg-[var(--background)] overflow-hidden relative z-[5]"
      >
        {/* Section label */}
        <div className="pt-20 pb-8 md:motion-safe:pb-0 md:motion-safe:pt-0 md:motion-safe:absolute md:motion-safe:top-24 left-0 right-0 z-10 pointer-events-none px-6">
          <div className="max-w-5xl mx-auto">
            <h2
              className="text-[var(--foreground)] leading-none"
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                letterSpacing: '-0.01em',
              }}
            >
              projects
            </h2>
          </div>
        </div>

        {/* Scrolling track */}
        <div
          ref={trackRef}
          className="flex flex-col items-center gap-6 px-6 pb-20 md:motion-safe:flex-row md:motion-safe:pb-0 md:motion-safe:pl-[10vw] md:motion-safe:pr-[10vw] md:motion-safe:h-screen md:motion-safe:w-max"
        >
          {SHOWN.map((p, i) => (
            <article
              key={p.number}
              ref={(el) => { cardsRef.current[i] = el; }}
              onClick={() => router.push(`/projects#project-${p.number}`)}
              className="group relative flex-shrink-0 w-full md:motion-safe:w-[70vw] max-w-2xl gap-8 md:motion-safe:gap-0 md:motion-safe:h-[60vh] md:motion-safe:max-h-[520px] rounded-2xl border border-[var(--border)] bg-[var(--background)] flex flex-col justify-between p-6 md:p-10 cursor-pointer hover:border-[var(--color-accent)] transition-colors duration-300"
              style={{ boxShadow: '0 16px 48px oklch(0.1 0 0 / 0.06)' }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <span className="font-mono text-4xl font-bold text-[var(--color-accent)] opacity-25 leading-none select-none">
                  {p.number}
                </span>
                <div className="flex items-center gap-3">
                  {p.private && (
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[var(--muted-foreground)] border border-[var(--border)] rounded-full px-3 py-1">
                      <FaLock className="w-3 h-3" /> private
                    </span>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-all duration-200 hover:scale-125 hover:rotate-12 inline-block"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live site"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[var(--muted-foreground)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <FaExternalLinkAlt className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Title + description */}
              <div>
                <h3 className="text-2xl font-bold mb-3 text-[var(--foreground)]">{p.title}</h3>
                <p className="text-[var(--muted-foreground)] leading-relaxed text-base">{p.description}</p>
              </div>

              {/* Tags + expand hint */}
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-[var(--color-accent)] border border-[var(--color-accent-muted)] rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-xs text-[var(--color-accent)] opacity-60 md:opacity-0 md:group-hover:opacity-60 transition-opacity whitespace-nowrap shrink-0">
                  view →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

    </>
  );
}
