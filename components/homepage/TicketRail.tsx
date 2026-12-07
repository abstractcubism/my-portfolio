import { hand } from './handFont';

/**
 * Close-up of the café order rail: every job and school, oldest first,
 * as order tickets clipped to a steel rail. Styled like the hero's rail
 * (same paper, header, handwriting), just bigger. The parent pans the
 * track sideways on scroll; this file is only the markup.
 */

type Ticket = {
  years: string;
  org: string;
  role: string;
  notes: string[];
  school?: boolean;
};

export const TICKETS: Ticket[] = [
  {
    years: "'19–'23",
    org: 'voorhees cs academy',
    role: 'Computer Science & Applied Engineering Academy, Voorhees HS',
    notes: ['four years of CS and engineering coursework'],
    school: true,
  },
  {
    years: "'21–'25",
    org: 'kuay tiew noodles',
    role: 'Manager',
    notes: ['supervised 10+ staff, kept a 4.6 Google rating', 'designed the menus in InDesign + Illustrator'],
  },
  {
    years: "'23–'24",
    org: 'voorhees high school',
    role: 'IT Intern',
    notes: ['reimaged and refurbished 1,000+ laptops/desktops', 'repaired screens, batteries, keyboards'],
  },
  {
    years: "'23–'27",
    org: 'rutgers',
    role: 'B.S. Business Analytics & IT + Computer Science',
    notes: ['graduating May 2027'],
    school: true,
  },
  {
    years: "'24–",
    org: 'rutgers oit',
    role: 'Head Supervisor / IT Support Specialist',
    notes: ['lead help desk operations, 200+ consultants', 'handle outages solo on late shifts'],
  },
  {
    years: "'25",
    org: 'construction specialties',
    role: 'AI Engineer Intern',
    notes: ['data analytics assistant in Azure AI Foundry + Fabric', 'HR LLM in Python + Flask'],
  },
  {
    years: "'25–'26",
    org: 'construction specialties',
    role: 'AI Technician Co-Op',
    notes: ['multi-agent ITSM solution', 'MCP server for Outlook Calendar + Fabric tables'],
  },
  {
    years: "'26–",
    org: 'taxflow',
    role: 'Full Stack Developer (freelance)',
    notes: ['React rebuild wired to Supabase, Stripe, Clerk', 'document-identification LLM with confidence scores'],
  },
  {
    years: "'26",
    org: "macy's",
    role: 'Technology Intern, MTECH',
    notes: ['AI and data analytics team'],
  },
];

const TILT = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2, -1];

const header =
  'mb-4 flex justify-between border-b border-dashed border-[#cfc6b4] pb-2.5 font-mono text-[0.85rem] tracking-[0.14em] text-[#77726a]';

export default function TicketRail({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        backgroundColor: '#eef0e4',
        backgroundImage:
          'linear-gradient(#d9dccb 2px,transparent 2px),linear-gradient(90deg,#d9dccb 2px,transparent 2px)',
        backgroundSize: '4rem 2rem',
      }}
    >
      {/* section label: stays put while the rail pans */}
      <div className="pointer-events-none absolute bottom-[6vh] left-0 right-0 z-30 px-6 motion-reduce:hidden">
        <div className="mx-auto flex max-w-5xl items-baseline justify-between md:max-w-6xl md:px-6">
          <h2
            className="leading-none text-[#2b2a26]"
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.01em' }}
          >
            experience &amp; education
          </h2>
          <span className="font-mono text-xs tracking-[0.2em] text-[#77726a]">keep scrolling →</span>
        </div>
      </div>

      <div ref={trackRef} data-rail-track className="relative flex h-full w-max flex-col pt-[11vh] will-change-transform">
        {/* the rail runs the full length of the track */}
        <span
          aria-hidden="true"
          className="relative z-20 block h-6 rounded-[0.35rem] border-[4px] border-[#2b2a26] bg-[#dcd8cf] shadow-[0_6px_0_rgba(43,42,38,0.12)]"
        />
        <ol aria-label="timeline: work and school" className="-mt-2 flex items-start gap-[3vw] px-[6vw]">
          {TICKETS.map((t, i) => (
            <li key={`${t.org}-${t.years}`} className="relative w-[clamp(18rem,25vw,25rem)] shrink-0 origin-top" style={{ zIndex: 10 - (i % 2) }}>
              <div
                data-ticket-card
                style={{ rotate: `${TILT[i % TILT.length]}deg` }}
                className="origin-top bg-[#fffdf8] px-7 pb-8 pt-5 text-[#2b2a26] shadow-[0_10px_22px_rgba(60,45,20,0.2)]"
              >
                <div className={header}>
                  <span>#{String(i + 1).padStart(2, '0')}{t.school ? ' · SCHOOL' : ''}</span>
                  <span>{t.years}</span>
                </div>
                <div className={`${hand.className} text-[clamp(2.4rem,3.2vw,3.2rem)] font-bold leading-none ${t.school ? 'text-[var(--color-accent)]' : ''}`}>
                  {t.org}
                </div>
                <div className="mt-3 font-mono text-[0.95rem] leading-snug text-[#77726a]">{t.role}</div>
                <ul className="mt-5 space-y-2 border-t border-dashed border-[#cfc6b4] pt-4">
                  {t.notes.map((n) => (
                    <li key={n} className={`${hand.className} text-[1.6rem] leading-tight`}>
                      – {n}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}

          {/* last ticket: the next order */}
          <li className="relative w-[clamp(18rem,25vw,25rem)] shrink-0 origin-top" style={{ zIndex: 10 }}>
            <div
              data-ticket-card
              style={{ rotate: '-2deg' }}
              className="origin-top bg-[#fffdf8] px-7 pb-8 pt-5 outline-[3px] outline-dashed outline-[var(--color-accent)] -outline-offset-[8px] shadow-[0_10px_22px_rgba(60,45,20,0.2)]"
            >
              <div className={header}>
                <span>#{String(TICKETS.length + 1).padStart(2, '0')}</span>
                <span>NEXT</span>
              </div>
              <div className={`${hand.className} text-[clamp(2.6rem,3.4vw,3.4rem)] font-bold leading-none text-[var(--color-accent)]`}>
                your team
              </div>
              <div className={`${hand.className} mt-4 text-[1.8rem] leading-tight text-[#b0542e]`}>↙ this is where you come in</div>
              <a
                href="/about"
                className="mt-5 inline-block border-2 border-[#2b2a26] bg-[#fffdf8] px-3 py-1 font-mono text-[0.75rem] text-[#2b2a26] shadow-[0_3px_0_#2b2a26] transition-transform hover:-translate-y-0.5"
              >
                full story →
              </a>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
