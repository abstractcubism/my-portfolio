'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { period: 'Jun 2023',   role: 'CS & Eng Academy',   org: 'Voorhees HS',  edu: true  },
  { period: 'May 2024',  role: 'IT Head Supervisor',  org: 'Rutgers OIT',  edu: false },
  { period: 'Jun 2025',   role: 'AI Engineer Intern',  org: 'Construction Specialties',          edu: false },
  { period: 'Oct 2025',  role: 'AI Technician Co-Op', org: 'Construction Specialties',          edu: false },
  { period: 'Mar 2026',  role: 'Full Stack Dev',       org: 'Taxflow',      edu: false },
  { period: 'June 2026',   role: 'Technology Intern',  org: 'Macys',        edu: false },
  { period: 'May 2027',   role: 'B.S. BAIT + CS',      org: 'Rutgers',      edu: true  },
];

export default function HeroHistory() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);
  const itemsRef   = useRef<(HTMLDivElement | null)[]>([]);
  const vLineRef   = useRef<HTMLDivElement>(null);
  const vItemsRef  = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1, duration: 1, ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        itemsRef.current.filter(Boolean),
        { y: 28, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.09,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
      // Phone timeline: the rail draws downward as the section scrolls past,
      // and each entry slides in when it reaches the lower part of the screen.
      gsap.fromTo(
        vLineRef.current,
        { scaleY: 0, transformOrigin: 'center top' },
        {
          scaleY: 1, ease: 'none',
          scrollTrigger: {
            trigger: vLineRef.current,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );

      vItemsRef.current.filter(Boolean).forEach((el) => {
        gsap.fromTo(
          el,
          { x: -16, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.5, ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="snap-section max-sm:flex max-sm:flex-col max-sm:justify-center relative z-[5] bg-[var(--background)] text-[var(--foreground)] px-6 py-16 md:py-20 overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* heading row */}
        <div className="flex items-baseline justify-between mb-10 md:mb-14">
          <h2
            ref={headingRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              lineHeight: 1,
            }}
          >
            experience &amp; education
          </h2>
          <Link
            href="/about"
            className="font-mono text-xs text-[var(--muted-foreground)] hover:text-[var(--color-accent)] transition-colors duration-200 hidden md:block"
          >
            full timeline →
          </Link>
        </div>

        {/* phone timeline: vertical, newest first */}
        <div className="relative md:hidden">
        <div
          ref={vLineRef}
          aria-hidden="true"
          className="absolute left-[4px] top-2 bottom-2 w-px bg-[var(--border)]"
        />
        <ol className="relative pl-6">
          {[...ITEMS].reverse().map((item, i) => (
            <li
              key={item.period + item.role}
              ref={el => { vItemsRef.current[i] = el; }}
              className="relative pb-7 last:pb-0"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-[0.3125rem] w-[0.5625rem] h-[0.5625rem] rounded-full ring-4 ring-[var(--background)] ${
                  item.edu
                    ? 'bg-[var(--color-accent)]'
                    : 'bg-[var(--muted-foreground)] opacity-60'
                }`}
              />
              <span className="block font-mono text-[0.6875rem] text-[var(--color-accent)] mb-1">
                {item.period}
              </span>
              <span className="block text-[0.9375rem] font-semibold text-[var(--foreground)] leading-snug">
                {item.role}
              </span>
              <span className="block text-[0.8125rem] text-[var(--muted-foreground)] italic">
                {item.org}
              </span>
            </li>
          ))}
        </ol>
        </div>
        <Link
          href="/about"
          className="md:hidden mt-8 inline-block font-mono text-xs text-[var(--muted-foreground)] hover:text-[var(--color-accent)] transition-colors duration-200"
        >
          full timeline →
        </Link>

        {/* desktop timeline */}
        <div className="relative hidden md:block">
          {/* connecting line – scaleX animated left→right */}
          <div
            ref={lineRef}
            className="absolute inset-x-0 h-px bg-[var(--border)] pointer-events-none"
            style={{ top: '5px' }}
          />

          {/* horizontal scroll wrapper for small screens */}
          <div className="overflow-x-auto -mx-6 px-6 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none' }}>
            <div className="grid grid-cols-7 gap-4 min-w-[640px]">
              {ITEMS.map((item, i) => (
                <div
                  key={i}
                  ref={el => { itemsRef.current[i] = el; }}
                  className="flex flex-col"
                >
                  {/* dot sits on the connector line */}
                  <div
                    className={`w-[10px] h-[10px] shrink-0 rounded-full ring-2 ring-[var(--background)] mb-5 ${
                      item.edu
                        ? 'bg-[var(--color-accent)]'
                        : 'bg-[var(--muted-foreground)] opacity-50'
                    }`}
                  />
                  <span className="font-mono text-[10px] leading-tight text-[var(--color-accent)] mb-1">
                    {item.period}
                  </span>
                  <span className="text-[12px] font-semibold text-[var(--foreground)] leading-snug mb-0.5">
                    {item.role}
                  </span>
                  <span className="text-[11px] text-[var(--muted-foreground)] italic leading-tight">
                    {item.org}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
