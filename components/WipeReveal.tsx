'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: React.ReactNode;
  /** Bar colour. Defaults to the site accent. */
  color?: string;
  /** Where the reveal fires, as a ScrollTrigger start value. */
  start?: string;
  className?: string;
};

/**
 * Block-wipe text reveal: a solid bar sweeps across the text left→right,
 * the text appears underneath it, then the bar retracts off to the right.
 * Drop it inside any heading: <h2><WipeReveal>projects</WipeReveal></h2>
 */
export default function WipeReveal({
  children,
  color = 'var(--color-accent)',
  start = 'top 85%',
  className = '',
}: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(textRef.current, { autoAlpha: 0 });
        gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center' });

        gsap
          .timeline({
            scrollTrigger: { trigger: rootRef.current, start, once: true },
          })
          .to(barRef.current, { scaleX: 1, duration: 0.5, ease: 'power3.inOut' })
          .set(textRef.current, { autoAlpha: 1 })
          .set(barRef.current, { transformOrigin: 'right center' })
          .to(barRef.current, { scaleX: 0, duration: 0.5, ease: 'power3.inOut' });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <span ref={rootRef} className={`relative inline-block ${className}`}>
      <span ref={textRef} className="inline-block">
        {children}
      </span>
      <span
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-0.06em] bottom-[0.02em] top-[0.08em] block"
        style={{ backgroundColor: color, transform: 'scaleX(0)' }}
      />
    </span>
  );
}
