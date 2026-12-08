'use client';

import { motion, useReducedMotion, useAnimationControls } from 'motion/react';
import { toggleNight, useNight } from '@/lib/night';
import { hand } from '@/components/homepage/handFont';

const BEADS = 11;

/**
 * Beaded pull chain hanging off a pendant lamp. Tug it (drag down, click or
 * Enter) and the café switches between day and after hours. `size` scales the
 * whole chain: the hero lamp uses the default, the nav sticker a short one.
 */
export default function PullChain({
  className = '',
  style,
  beads = BEADS,
  hint = true,
}: {
  className?: string;
  style?: React.CSSProperties;
  beads?: number;
  hint?: boolean;
}) {
  const night = useNight();
  const reduce = useReducedMotion();
  const controls = useAnimationControls();

  const pull = async () => {
    toggleNight();
    if (reduce) return;
    await controls.start({ y: '1.1rem', transition: { duration: 0.09, ease: 'easeIn' } });
    controls.start({ y: 0, rotate: [0, 6, -4, 2, 0], transition: { type: 'spring', stiffness: 520, damping: 9 } });
  };

  return (
    <motion.button
      type="button"
      onClick={pull}
      aria-pressed={night}
      aria-label={night ? 'pull the chain: turn the café lights back on' : 'pull the chain: turn the café lights off'}
      title={night ? 'lights on' : 'lights off'}
      className={`group pointer-events-auto absolute flex origin-top cursor-pointer flex-col items-center outline-none ${className}`}
      style={style}
      animate={controls}
      drag={reduce ? false : 'y'}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.18}
      dragSnapToOrigin
      onDragEnd={(_, info) => { if (info.offset.y > 10) pull(); }}
      whileHover={reduce ? undefined : { rotate: [0, 4, -3, 0], transition: { duration: 0.6 } }}
    >
      {Array.from({ length: beads }).map((_, i) => (
        <span key={i} className="mb-[0.12rem] block h-[0.3rem] w-[0.3rem] rounded-full bg-[#9a968c] shadow-[inset_-0.05rem_-0.05rem_0_#5f5b52]" />
      ))}
      <span className="mt-[0.05rem] block h-[0.85rem] w-[0.55rem] rounded-[0.3rem] border-2 border-[#6b4f3a] bg-[#e0b43a] shadow-[0_0.15rem_0.3rem_rgba(50,30,10,0.35)] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[var(--color-accent)]" />
      {hint && (
        <span className={`${hand.className} pointer-events-none absolute left-[0.9rem] top-full -mt-[0.9rem] whitespace-nowrap text-[1.15rem] font-bold leading-none text-[#b0542e] transition-opacity duration-300 ${night ? 'opacity-0' : 'opacity-90'}`}>
          pull
        </span>
      )}
    </motion.button>
  );
}
