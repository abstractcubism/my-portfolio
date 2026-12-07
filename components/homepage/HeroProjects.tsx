'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import { PROJECTS } from '@/lib/projects';
import ProjectsMenu from './ProjectsMenu';
import AiFlag from '@/components/AiFlag';
import TicketRail, { LOOKS, type Look } from './TicketRail';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const router     = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<(HTMLElement | null)[]>([]);
  const stageRef   = useRef<HTMLDivElement>(null);
  const railRef    = useRef<HTMLDivElement>(null);
  const railTrack  = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // MOCK: ?rail=a|b|c picks the rail look while Leah chooses (default gingham)
  const [look, setLook] = useState<Look | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('rail');
    setLook(LOOKS.includes(q as Look) ? (q as Look) : 'gingham');
  }, []);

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
    if (!look) return;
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

    // Tablet and up: the menu board comes off its hooks (hinged on the left,
    // swings, then drops) and lands us on a close-up of the order rail, which
    // then pans right through the whole timeline as you scroll.
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const stage = stageRef.current;
      const rail = railRef.current;
      const railInner = railTrack.current;
      const board = section.querySelector<HTMLElement>('[data-board]');
      const heading = section.querySelector<HTMLElement>('[data-projects-heading]');
      if (!stage || !rail || !railInner || !board) return;

      const panDistance = () => Math.max(0, railInner.scrollWidth - window.innerWidth);
      const vh = () => window.innerHeight;

      // Durations are in viewport heights of scroll; the pan is panDistance/vh
      // so the rail moves 1:1 with the wheel.
      const pan = () => panDistance() / vh();
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 64px', // right under the navbar, where the gallery hand-off leaves it
          end: () => '+=' + Math.round(vh() * 1.1 + panDistance()),
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.set(board, { transformOrigin: '1.5rem 1.5rem' });
      tl.to({}, { duration: 0.15 }) // a beat to read the menu
        // right hook gives: the board drops onto its left hook and swings
        .to(board, { rotation: 26, duration: 0.22, ease: 'power2.in' })
        .to(board, { rotation: 15, duration: 0.14, ease: 'sine.inOut' })
        .to(board, { rotation: 22, duration: 0.11, ease: 'sine.inOut' })
        .to(board, { rotation: 18, duration: 0.08, ease: 'sine.inOut' })
        .addLabel('fall')
        // left hook gives too: it falls out of frame
        .to(board, { y: () => vh() * 1.3, rotation: 64, duration: 0.4, ease: 'power2.in' }, 'fall')
        .to(heading, { opacity: 0, y: -20, duration: 0.15 }, 'fall')
        .set(board, { autoAlpha: 0 }, 'fall+=0.4')
        // behind it: the rail, close up
        .fromTo(rail, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power1.out' }, 'fall-=0.12')
        .to(railInner, { x: () => -panDistance(), duration: pan }, 'fall+=0.3')
        .to({}, { duration: 0.1 }); // settle on the last ticket

      // Tickets swing on their clips as the rail pans: each is a damped
      // pendulum pushed by the rail's speed and acceleration.
      const cards = gsap.utils.toArray<HTMLElement>('[data-ticket-card]', rail);
      const swing = cards.map((_, i) => ({ a: 0, v: 0, k: 0.018 + (i % 3) * 0.004 }));
      let prevX = 0;
      let prevVx = 0;
      const tick = () => {
        const x = Number(gsap.getProperty(railInner, 'x')) || 0;
        const vx = x - prevX;
        const ax = vx - prevVx;
        prevX = x;
        prevVx = vx;
        cards.forEach((card, i) => {
          const s = swing[i];
          s.v += -s.k * s.a - 0.07 * s.v + 0.06 * ax + 0.004 * vx;
          s.a = gsap.utils.clamp(-18, 18, s.a + s.v);
          if (Math.abs(s.a) < 0.01 && Math.abs(s.v) < 0.01) s.a = s.v = 0;
          gsap.set(card, { rotation: s.a });
        });
      };
      const swingST = ScrollTrigger.create({
        trigger: stage,
        start: 'top 64px',
        end: () => '+=' + Math.round(vh() * 1.1 + panDistance()),
        onToggle: ({ isActive }) => {
          prevX = Number(gsap.getProperty(railInner, 'x')) || 0;
          prevVx = 0;
          if (isActive) gsap.ticker.add(tick);
          else gsap.ticker.remove(tick);
        },
      });

      return () => {
        gsap.ticker.remove(tick);
        swingST.kill();
        gsap.set(cards, { clearProps: 'transform' });
        tl.scrollTrigger?.kill();
        tl.kill();
        gsap.set([board, heading, rail, railInner], { clearProps: 'all' });
      };
    });

    return () => mm.revert();
  }, [look]);

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="snap-section bg-[var(--background)] relative max-md:z-[5] max-md:overflow-hidden max-md:flex max-md:flex-col max-md:justify-center"
      >
        {/* md+: one pinned screen (menu board, then the timeline rail behind it) */}
        <div
          ref={stageRef}
          className="max-md:contents md:relative md:flex md:h-[calc(100vh-64px)] md:flex-col md:justify-center md:bg-[var(--background)] md:motion-reduce:h-auto md:motion-reduce:py-20"
        >
        {/* Section label */}
        <div data-projects-heading className="relative left-0 right-0 z-10 pointer-events-none px-6 pt-4 md:pt-0">
          <div className="max-w-5xl md:max-w-6xl md:px-6 mx-auto">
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
                  <AiFlag p={p} />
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

        {/* Tablet and up: the café menu of everything */}
        <div className="hidden md:block relative z-[8]">
          <div className="relative z-[8] pt-8">
            <ProjectsMenu />
          </div>
        </div>

        {/* Tablet and up: the order rail with the full timeline (revealed when the board falls).
            Reduced motion: a plain strip under the menu that scrolls sideways. */}
        <div
          ref={railRef}
          className="hidden md:block md:absolute md:inset-0 md:z-[7] md:opacity-0 md:motion-reduce:relative md:motion-reduce:mt-16 md:motion-reduce:h-[38rem] md:motion-reduce:opacity-100"
        >
          {look && <TicketRail trackRef={railTrack} look={look} />}
        </div>
        </div>
      </section>

    </>
  );
}
