'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import WipeReveal from '@/components/WipeReveal';

/** fade-up variant for an education row's parts */
const rise = (delay: number) => ({
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: 'easeOut' as const } },
});

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Entry = {
  date: string;
  /** shown in the big rolling year on the left rail */
  year: string;
  role: string;
  org: string;
  note?: string;
  bullets: string[];
};

const EXPERIENCE: Entry[] = [
  {
    date: 'June 2026 – August 2026',
    year: '2026',
    role: 'Technology Intern',
    org: "Macy's",
    bullets: ['Upcoming for Summer 2026!', 'AI and Data Analytics team'],
  },
  {
    date: 'March 2026 – Present',
    year: '2026',
    role: 'Full Stack Developer (Freelance)',
    org: 'Taxflow - An unannounced startup',
    bullets: [
      'Redesign and implement web application using React',
      'Establish connections to SupaBase, Stripe, Clerk, and other third-party services',
      'Develop identification LLM connected to an AI based on confidence scores',
    ],
  },
  {
    date: 'October 2025 – May 2026',
    year: '2025',
    role: 'AI Technician Co-Op',
    org: 'Construction Specialties Group',
    bullets: [
      'Developed a multi-agentic ITSM solution for managing and optimizing IT services',
      'Developed and connected to an MCP server for modifying Outlook Calendar and Fabric tables',
    ],
  },
  {
    date: 'June 2025 – Aug 2025',
    year: '2025',
    role: 'AI Engineer Intern',
    org: 'Construction Specialties Group',
    bullets: [
      'Built internal Data Analytics Assistant in Microsoft AI Foundry with access to SuperScreen DB + Microsoft Fabric',
      'Wrote sample SQL queries for large purchase order datasets',
      'Developed HR LLM in Python + Flask web app',
    ],
  },
  {
    date: 'May 2024 – Present',
    year: '2024',
    role: 'Head Supervisor / IT Support Specialist',
    org: 'Rutgers Office of Information Technology',
    bullets: [
      'Lead Help Desk operations, supervise 200+ consultants',
      'Resolve advanced hardware/software/network issues via ServiceNow',
      'Managed outages independently during late shifts',
    ],
  },
  {
    date: 'Summer 2023 – 2024',
    year: '2023',
    role: 'IT Intern',
    org: 'Voorhees High School',
    bullets: ['Reimaged and refurbished 1,000+ laptops/desktops', 'Repaired laptops (screens, batteries, keyboards)'],
  },
  {
    date: 'October 2021 – February 2025',
    year: '2021',
    role: 'Manager',
    org: 'Kuay Tiew Noodles and More',
    bullets: [
      'Supervised 10+ staff, maintained 4.6 Google rating',
      'Designed menus with Adobe InDesign, Illustrator, Photoshop',
      'Handled customer service challenges in high-pressure environment',
    ],
  },
];

type School = {
  year: string;
  date: string;
  school: string;
  sub: string;
  degree: string;
  stamps: string[];
  listLabel: string;
  list: string[];
};

const EDUCATION: School[] = [
  {
    year: '2027',
    date: 'expected May 2027',
    school: 'Rutgers University',
    sub: 'The State University of New Jersey · Rutgers Business School',
    degree: 'Bachelor in Business Analytics and IT (BAIT) and Computer Science',
    stamps: ['GPA 3.5', 'Dean’s List · Sophomore Year', 'Dean’s List · Fall Junior Year'],
    listLabel: 'coursework',
    list: ['Data Structures', 'Python', 'SQL', 'R', 'Statistics', 'Business Fundamentals'],
  },
  {
    year: '2023',
    date: 'June 2023',
    school: 'Voorhees High School',
    sub: 'Computer Science & Applied Engineering Academy',
    degree: '1 of 25 students selected for a 4-year technical program',
    stamps: ['GPA 3.7', 'National Technical Honors Society'],
    listLabel: 'projects in',
    list: ['Programming', 'ML', 'Data analytics', 'Networking', 'Cybersecurity'],
  },
];

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontStyle: 'italic',
  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
  letterSpacing: '-0.01em',
};

/**
 * Full timeline. As you scroll, a green line draws down the timeline with a
 * dot riding its tip; each role lights up and wipes in when the dot reaches
 * it, and the big year on the left rail rolls to match.
 */
export default function History() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        if (!track) return;

        // Progress line + riding dot, scrubbed to scroll.
        gsap.fromTo(
          '[data-tl-progress]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: track, start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
          }
        );
        gsap.fromTo(
          '[data-tl-tip]',
          { top: '0%' },
          {
            top: '100%',
            ease: 'none',
            scrollTrigger: { trigger: track, start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
          }
        );

        gsap.utils.toArray<HTMLElement>('[data-tl-entry]').forEach((entry, i) => {
          const node = entry.querySelector('[data-tl-node]');
          const role = entry.querySelector('[data-tl-role]');
          const rest = entry.querySelectorAll('[data-tl-rest]');

          gsap.set(role, { clipPath: 'inset(0 100% 0 0)' });
          gsap.set(rest, { opacity: 0, y: 14 });
          gsap.set(node, { scale: 0.6, backgroundColor: 'var(--background)' });

          gsap
            .timeline({
              scrollTrigger: {
                trigger: entry,
                start: 'top 60%',
                toggleActions: 'play none none reverse',
                onEnter: () => setActive(i),
                onLeaveBack: () => setActive(Math.max(0, i - 1)),
              },
            })
            .to(node, { scale: 1, backgroundColor: 'var(--color-accent)', duration: 0.3, ease: 'back.out(3)' })
            .to(role, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power3.out' }, 0.05)
            .to(rest, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' }, 0.2);
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative z-10 scroll-mt-24 bg-[var(--background)] px-6 pb-8 pt-24 text-[var(--foreground)] transition-colors duration-500"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-14 leading-none text-[var(--foreground)]" style={headingStyle}>
          <WipeReveal>experience</WipeReveal>
        </h2>

        <div className="grid gap-x-12 md:grid-cols-[13rem_1fr]">
          {/* Sticky rolling year (desktop) */}
          <div className="hidden md:block">
            <div className="sticky top-32">
              <div
                className="relative h-[1.1em] overflow-hidden leading-none text-[var(--color-accent)]"
                style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '5.5rem' }}
                aria-hidden="true"
              >
                <YearRoller year={EXPERIENCE[active].year} />
              </div>
            </div>
          </div>

          {/* Timeline track */}
          <div ref={trackRef} className="relative pl-10">
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-[var(--border)]" />
            <span
              aria-hidden
              data-tl-progress
              className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-[var(--color-accent)]"
            />
            <span aria-hidden className="absolute bottom-2 left-0 top-2 w-[11px]">
              <span
                data-tl-tip
                className="absolute left-1/2 top-full h-[11px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)] shadow-[0_0_0_5px_var(--color-accent-subtle)]"
              />
            </span>

            {EXPERIENCE.map((item) => (
              <article key={item.role + item.date} data-tl-entry className="relative pb-14 last:pb-2">
                <span
                  data-tl-node
                  aria-hidden
                  className="absolute -left-10 top-1 h-[11px] w-[11px] rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-accent)]"
                />
                <p data-tl-rest className="mb-1 font-mono text-xs tracking-wide text-[var(--muted-foreground)]">
                  {item.date}
                </p>
                <h3 data-tl-role className="text-xl font-semibold text-[var(--color-accent)] md:text-2xl">
                  {item.role}
                </h3>
                <p data-tl-rest className="text-[var(--muted-foreground)]">
                  {item.org}
                </p>
                <ul className="mt-3 space-y-1.5 text-[var(--foreground)]">
                  {item.bullets.map((b) => (
                    <li data-tl-rest key={b} className="flex gap-2">
                      <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <h2 className="mb-10 mt-24 leading-none text-[var(--foreground)]" style={headingStyle}>
          <WipeReveal>education</WipeReveal>
        </h2>
        <div className="border-b border-[var(--border)]">
          {EDUCATION.map((item) => (
            <motion.article
              key={item.school}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.4 }}
              className="relative grid gap-x-12 gap-y-3 py-10 md:grid-cols-[13rem_1fr]"
            >
              {/* hairline that draws across as the row arrives */}
              <motion.span
                aria-hidden
                variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } } }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-[var(--border)]"
              />
              <motion.div variants={rise(0.1)}>
                <p
                  className="leading-none text-[var(--color-accent)]"
                  style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
                >
                  {item.year}
                </p>
                <p className="mt-2 font-mono text-xs tracking-wide text-[var(--muted-foreground)]">{item.date}</p>
              </motion.div>

              <div>
                <motion.h3
                  variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, shown: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] } } }}
                  className="leading-[1.05] text-[var(--foreground)]"
                  style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
                >
                  {item.school}
                </motion.h3>
                <motion.p variants={rise(0.25)} className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  {item.sub}
                </motion.p>
                <motion.p variants={rise(0.32)} className="mt-4 max-w-xl text-lg text-[var(--foreground)]">
                  {item.degree}
                </motion.p>
                <motion.div variants={rise(0.4)} className="mt-4 flex flex-wrap gap-2">
                  {item.stamps.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-[var(--color-accent-subtle)] px-3 py-1 font-mono text-xs text-[var(--color-accent)]"
                    >
                      {s}
                    </span>
                  ))}
                </motion.div>
                <motion.p variants={rise(0.48)} className="mt-4 text-sm text-[var(--muted-foreground)]">
                  <span className="mr-2 font-mono text-xs uppercase tracking-[0.12em]">{item.listLabel}</span>
                  {item.list.join(' · ')}
                </motion.p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Rolls the old year up and out, the new one up and in. */
function YearRoller({ year }: { year: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(year);

  useGSAP(
    () => {
      if (prev.current === year || !ref.current) return;
      prev.current = year;
      gsap.fromTo(ref.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
    },
    { dependencies: [year] }
  );

  return (
    <span ref={ref} className="block">
      {year}
    </span>
  );
}
