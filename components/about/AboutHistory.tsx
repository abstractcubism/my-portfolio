import Link from 'next/link';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa';
import { EDUCATION, EXPERIENCE } from '@/lib/aboutHistory';
import s from '@/components/mobile/CafeMobile.module.css';

type Entry = (typeof EXPERIENCE)[number];

const highlights = EXPERIENCE
  .filter((entry, i, entries) => entries.findIndex(earlier => earlier.org === entry.org) === i)
  .slice(0, 2);

function TicketLabel({ entry }: { entry: Entry }) {
  return (
    <span className="grid min-w-0 gap-1">
      <span className="font-mono text-[0.68rem] tracking-wide text-[#665543]">{entry.date}</span>
      <strong className="text-sm leading-snug text-[#33462b]">{entry.role}</strong>
      <span className="text-sm leading-snug">{entry.org}</span>
    </span>
  );
}

function TicketDetails({ entry }: { entry: Entry }) {
  return (
    <details className={s.receipt}>
      <summary className="group flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <TicketLabel entry={entry} />
        <FaArrowDown aria-hidden="true" size={12} className="shrink-0 text-[#355233] group-open:rotate-180" />
      </summary>
      {entry.note && <p className="mt-3 text-sm italic text-[#604f3f]">{entry.note}</p>}
      <ul className="mt-3 list-disc space-y-1.5 border-t border-dashed border-[#ad987d] pl-4 pt-3 text-sm leading-relaxed">
        {entry.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
      </ul>
    </details>
  );
}

export function MobileExperiencePreview() {
  return (
    <section aria-labelledby="mobile-experience-preview" className={`${s.pageWidth} py-8 desktop:hidden`}>
      <div className={s.cork}>
        <h2 id="mobile-experience-preview" className={`${s.corkTitle} mb-5`}>experience</h2>
        <ul className={s.receiptList}>
          {highlights.map(entry => (
            <li key={entry.org} className={s.receipt}><TicketLabel entry={entry} /></li>
          ))}
        </ul>
        <Link href="/about#timeline" className={`${s.contactLink} mt-3 font-mono text-xs font-medium`}>
          experience &amp; education <FaArrowRight aria-hidden="true" size={12} />
        </Link>
      </div>
    </section>
  );
}

export default function AboutHistory() {
  return (
    <section aria-labelledby="mobile-about-experience" className={`${s.pageWidth} py-8 desktop:hidden`}>
      <div className={s.cork}>
        <h2 id="mobile-about-experience" className={`${s.corkTitle} mb-5`}>experience</h2>
        <div className={s.receiptList}>
          {EXPERIENCE.map(entry => <TicketDetails key={entry.date} entry={entry} />)}
        </div>
        <h2 className={`${s.corkTitle} mb-5 mt-8`}>education</h2>
        <div className={s.receiptList}>
          {EDUCATION.map(entry => <TicketDetails key={entry.date} entry={entry} />)}
        </div>
      </div>
    </section>
  );
}
