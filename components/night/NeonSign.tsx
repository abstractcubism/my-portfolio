import { hand } from '@/components/homepage/handFont';

/** "open late ☾" in pink neon tube on the hero wall; only lit after hours */
export default function NeonSign({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`night-only pointer-events-none absolute ${className}`}>
      <span className={`${hand.className} neon-pink block -rotate-[4deg] whitespace-nowrap text-[clamp(2.6rem,4.4vw,4.6rem)] font-bold leading-none`}>
        open late <span className="text-[0.8em]">☾</span>
      </span>
    </div>
  );
}
