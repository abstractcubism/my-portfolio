"use client";
import { motion } from "motion/react";
import { EDUCATION, EXPERIENCE } from "@/lib/aboutHistory";

const entries = [EDUCATION[0], ...EXPERIENCE, EDUCATION[1]];

export default function History() {
  return (
    <section className="desktop:hidden px-6 pb-8 pt-24 scroll-mt-24 bg-[var(--background)] text-[var(--foreground)] relative z-10 overflow-hidden transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-[var(--foreground)] leading-none mb-12"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            letterSpacing: '-0.01em',
          }}
        >
          experience &amp; education
        </h2>

        {entries.map((item, index) => (
          <motion.div
            key={item.date}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.04, ease: 'easeOut' }}
            className="group grid grid-cols-[2.5rem_1fr] gap-x-6 py-8 border-t border-[var(--border)]"
          >
            <span
              className="font-mono text-sm pt-0.5 text-[var(--color-accent)] tabular-nums"
              aria-hidden
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="inline-block font-mono text-xs text-[var(--muted-foreground)] tracking-wide mb-2">
                {item.date}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-accent)]">{item.role}</h3>
                <p className="text-[var(--muted-foreground)]">{item.org}</p>
                {item.note && <p className="italic text-[var(--muted-foreground)]">{item.note}</p>}
                <ul className="list-disc list-inside text-[var(--foreground)] mt-2 space-y-1">
                  {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="border-t border-[var(--border)]" />
      </div>
    </section>
  );
}

