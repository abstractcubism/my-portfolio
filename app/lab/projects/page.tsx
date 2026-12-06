import type { Metadata } from 'next';
import StackedCards from '@/components/lab/StackedCards';
import HoverList from '@/components/lab/HoverList';
import InkShowcase from '@/components/lab/InkShowcase';

// Scratch page for comparing projects-section directions. Remove before merging.
export const metadata: Metadata = {
  title: 'projects lab',
  robots: { index: false, follow: false },
};

function Label({ letter, name, note }: { letter: string; name: string; note: string }) {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-6 pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-accent)]">option {letter}</p>
      <h2 className="mt-2 text-4xl leading-none" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
        {name}
      </h2>
      <p className="mt-3 max-w-xl text-sm text-[var(--muted-foreground)]">{note}</p>
    </div>
  );
}

export default function ProjectsLab() {
  return (
    <main className="mt-16 bg-[var(--background)] text-[var(--foreground)]">
      <Label letter="A" name="stacked sticky cards" note="Scroll: each card sticks, and the next slides over it while it shrinks back." />
      <StackedCards />
      <Label letter="B" name="editorial hover list" note="Hover a title (desktop): the preview floats after your cursor." />
      <HoverList />
      <Label letter="C" name="ink-reveal showcase" note="Scroll: previews develop in with an ink-wash edge; titles un-liquify." />
      <InkShowcase />
      <div className="h-[40vh]" />
    </main>
  );
}
