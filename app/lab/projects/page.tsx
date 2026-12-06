import type { Metadata } from 'next';
import DesktopWindows from '@/components/lab/DesktopWindows';
import ScrubDemo from '@/components/lab/ScrubDemo';
import PosterWall from '@/components/lab/PosterWall';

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
      <Label letter="1" name="desktop of windows" note="Drag the windows around. Double-click one, hit the green dot, or use the dock to open it." />
      <DesktopWindows />
      <Label letter="2" name="scroll-scrubbed demo" note="Keep scrolling: the laptop pins and the reroot demo plays with your scroll while the story steps through." />
      <ScrubDemo />
      <Label letter="3" name="poster wall" note="The wall tilts as you scroll. Hover a poster to peel it up and see the details." />
      <PosterWall />
      <div className="h-[40vh]" />
    </main>
  );
}
