'use client';

import { motion, useReducedMotion, useAnimationControls } from 'motion/react';
import { toggleNight, useNight } from '@/lib/night';

const BEADS = 11;

/**
 * Beaded pull chain hanging off a pendant lamp. Tug it (drag down, click or
 * Enter) and the café switches between day and after hours. Sized in em, so it
 * scales with whatever lamp it hangs from.
 */
export default function PullChain({
  className = '',
  style,
  beads = BEADS,
}: {
  className?: string;
  style?: React.CSSProperties;
  beads?: number;
}) {
  const night = useNight();
  const reduce = useReducedMotion();
  const controls = useAnimationControls();

  const pull = async () => {
    toggleNight();
    if (reduce) return;
    await controls.start({ y: '1.1em', transition: { duration: 0.09, ease: 'easeIn' } });
    // springs only take two keyframes, so the sway needs its own tween or the chain never comes back up
    controls.start({ y: 0, rotate: [0, 6, -4, 2, 0], transition: {
      y: { type: 'spring', stiffness: 520, damping: 9 },
      rotate: { duration: 0.7, ease: 'easeOut' },
    } });
  };

  return (
    <motion.button
      type="button"
      onClick={pull}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pull(); } }}
      aria-pressed={night}
      aria-label={night ? 'pull the chain: turn the café lights back on' : 'pull the chain: turn the café lights off'}
      title={night ? 'lights on' : 'lights off'}
      className={`group pointer-events-auto absolute flex -translate-x-1/2 origin-top cursor-pointer flex-col items-center outline-none ${className}`}
      style={style}
      animate={controls}
    >
      {Array.from({ length: beads }).map((_, i) => (
        <span key={i} className="mb-[0.12em] block h-[0.3em] w-[0.3em] rounded-full bg-[#9a968c] shadow-[inset_-0.05em_-0.05em_0_#5f5b52]" />
      ))}
      <span className="mt-[0.05em] block h-[0.85em] w-[0.55em] rounded-[0.3em] border-2 border-[#6b4f3a] bg-[#e0b43a] shadow-[0_0.15em_0.3em_rgba(50,30,10,0.35)] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[var(--color-accent)]" />
    </motion.button>
  );
}
