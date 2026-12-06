import type { Metadata } from 'next';
import MenuPolaroid from '@/components/lab/MenuPolaroid';
import Scrapbook from '@/components/lab/Scrapbook';
import ReceiptPrinter from '@/components/lab/ReceiptPrinter';
import MatchaMenu from '@/components/lab/MatchaMenu';
import TerminalProjects from '@/components/lab/TerminalProjects';
import StickySplit from '@/components/lab/StickySplit';
import AccordionStrips from '@/components/lab/AccordionStrips';
import DevelopingPolaroids from '@/components/lab/DevelopingPolaroids';
import DetectiveBoard from '@/components/lab/DetectiveBoard';

// Scratch page for picking a projects-section direction. Remove before merging.
export const metadata: Metadata = {
  title: 'projects lab',
  robots: { index: false, follow: false },
};

const SECTIONS = [
  { n: '5 + 17', id: 'menu-polaroid', name: 'café menu + polaroid', note: 'Hover a drink: its polaroid clips onto the board and develops into a preview. Click to read more.', C: MenuPolaroid },
  { n: 2, id: 'scrapbook', name: 'scrapbook', note: 'Keep scrolling: the notebook pins and the pages turn, one project per spread.', C: Scrapbook },
  { n: 4, id: 'receipt', name: 'receipt printer', note: 'Pick an order on the left and it prints out.', C: ReceiptPrinter },
  { n: 5, id: 'matcha', name: 'matcha menu', note: 'Hover a drink: the cup fills and the description shows.', C: MatchaMenu },
  { n: 9, id: 'terminal', name: 'terminal', note: 'Runs ls on its own. Click a file, or type: cat reroot, help, clear.', C: TerminalProjects },
  { n: 13, id: 'split', name: 'sticky split', note: 'Names stay pinned on the left; the active one grows and turns green.', C: StickySplit },
  { n: 15, id: 'strips', name: 'accordion strips', note: 'Hover a strip to stretch it open.', C: AccordionStrips },
  { n: 17, id: 'polaroids', name: 'developing polaroids', note: 'Scroll slowly: each shot develops from blank film.', C: DevelopingPolaroids },
  { n: 18, id: 'board', name: 'detective board', note: 'Hover a theme to follow its string. Cards link to the write-ups.', C: DetectiveBoard },
];

export default function ProjectsLab() {
  return (
    <main className="mt-16 bg-[var(--background)] text-[var(--foreground)]">
      <nav className="sticky top-16 z-40 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-6 py-3 font-mono text-xs [&::-webkit-scrollbar]:hidden">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap text-[var(--muted-foreground)] hover:text-[var(--color-accent)]">
              {s.n} · {s.name}
            </a>
          ))}
        </div>
      </nav>
      {SECTIONS.map(({ n, id, name, note, C }) => (
        <section key={id} id={id} className="scroll-mt-28 border-b border-[var(--border)] pb-24">
          <div className="mx-auto max-w-6xl px-6 pb-8 pt-24">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-accent)]">idea {n}</p>
            <h2 className="mt-2 text-4xl leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
              {name}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[var(--muted-foreground)]">{note}</p>
          </div>
          <C />
        </section>
      ))}
      <div className="h-[30vh]" />
    </main>
  );
}
