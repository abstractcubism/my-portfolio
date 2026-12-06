'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import Link from 'next/link';
import { PROJECTS } from '@/lib/projects';
import WipeReveal from '@/components/WipeReveal';
import ProjectDemo from './ProjectDemo';
import ProjectPosters from './ProjectPosters';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const router     = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // Phones swipe through the cards natively; we only track which one is centred.
  const visible = PROJECTS.filter((p) => !p.comingSoon);
  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track || window.innerWidth >= 768) return;
    const first = cardsRef.current[0];
    const step = first ? first.offsetWidth + 16 : track.clientWidth;
    setActive(Math.min(visible.length - 1, Math.round(track.scrollLeft / step)));
  };
  const goTo = (i: number) => {
    const card = cardsRef.current[i];
    const track = trackRef.current;
    if (!card || !track) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 24, behavior: 'smooth' });
  };

  useEffect(() => {
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia(section);

    // Phones: the track is a native swipe carousel; it slides in once.
    // Tablet and up gets the scroll demo + poster wall instead (own animations).
    mm.add('(max-width: 767px)', () => {
      gsap.fromTo(
        track,
        { x: 80, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none reverse' },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="snap-section bg-[var(--background)] relative z-[5] max-md:overflow-hidden max-md:flex max-md:flex-col max-md:justify-center"
      >
        {/* Section label */}
        <div className="left-0 right-0 z-10 pointer-events-none px-6 pt-4 md:pt-24">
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
              <WipeReveal>projects</WipeReveal>
            </h2>
          </div>
        </div>

        {/* Scrolling track */}
        <div
          ref={trackRef}
          onScroll={onTrackScroll}
          className="flex md:hidden items-stretch gap-4 px-6 pt-8 pb-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((p, i) => (
            <article
              key={p.number}
              ref={(el) => { cardsRef.current[i] = el; }}
              onClick={() => router.push(`/projects#project-${p.number}`)}
              className={`group relative flex-shrink-0 w-[84vw] md:w-[70vw] max-w-2xl min-h-[58svh] md:min-h-0 snap-start ${i === active ? '' : 'max-md:scale-[0.94] max-md:opacity-70'} md:h-[60vh] md:max-h-[520px] gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] flex-col justify-between p-6 md:p-10 cursor-pointer hover:border-[var(--color-accent)] md:transition-colors md:duration-300 max-md:transition-all max-md:duration-500 ${p.comingSoon ? 'hidden md:flex' : 'flex'}`}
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
                <span className="font-mono text-xs text-[var(--color-accent)] opacity-0 group-hover:opacity-60 transition-opacity whitespace-nowrap shrink-0">
                  view →
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Phone carousel dots */}
        <div className="md:hidden flex items-center justify-center gap-2 pb-6" role="tablist" aria-label="Projects">
          {visible.map((p, i) => (
            <button
              key={p.number}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show ${p.title}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-[var(--color-accent)]' : 'w-1.5 bg-[var(--muted-foreground)] opacity-40'
              }`}
            />
          ))}
          <span className="ml-3 font-mono text-[10px] text-[var(--muted-foreground)]">swipe →</span>
        </div>

        {/* Tablet and up: featured reroot demo, then the poster wall */}
        <div className="hidden md:block">
          <ProjectDemo />
          <div className="mx-auto flex max-w-6xl items-baseline justify-between px-6 pt-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">more things i&apos;ve built</p>
            <Link href="/projects" className="font-mono text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--color-accent)]">
              all projects →
            </Link>
          </div>
          <ProjectPosters projects={PROJECTS.filter((p) => p.title !== 'reroot')} />
        </div>
      </section>

    </>
  );
}
