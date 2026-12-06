import Image from 'next/image';
import type { LabProject } from './labData';

/** Project screenshot, or a placeholder when there isn't one yet. */
export default function Shot({ p, className = '', sizes = '480px', style }: { p: LabProject; className?: string; sizes?: string; style?: React.CSSProperties }) {
  return (
    <div className={`relative overflow-hidden bg-[var(--muted)] ${className}`} style={style}>
      {p.preview ? (
        <Image src={p.preview} alt={`${p.title} screenshot`} fill sizes={sizes} className="object-cover object-left-top" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-center">
          <span className="text-4xl text-[var(--color-accent)]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            {p.title.split(' ').map((w) => w[0]).join('').toLowerCase()}
          </span>
          <span className="font-mono text-[10px] text-[var(--muted-foreground)]">screenshot needed</span>
        </div>
      )}
    </div>
  );
}
