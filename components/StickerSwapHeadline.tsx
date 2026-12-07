'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

export type StickerWord = {
  word: string;
  sticker: string;
  alt: string;
  /** Sticker keeps slowly spinning while shown (good for records, round things). */
  spin?: boolean;
};

type Props = {
  lead: string;
  words: StickerWord[];
  /** ms each word stays on screen */
  interval?: number;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Headline whose last word rolls to the next option. As it swaps, the
 * sticker beside it pops off and a new one pops into its place.
 */
export default function StickerSwapHeadline({ lead, words, interval = 2600, className = '', style }: Props) {
  const [index, setIndex] = useState(0);
  const slotRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stickerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const spinTween = useRef<gsap.core.Tween | null>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`);
    const update = () => setAnimate(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // Initial state: only the first word and sticker visible.
  useEffect(() => {
    if (!animate) return;
    wordRefs.current.forEach((el, i) => el && gsap.set(el, { yPercent: i === 0 ? 0 : 110, autoAlpha: i === 0 ? 1 : 0 }));
    stickerRefs.current.forEach((el, i) => el && gsap.set(el, { scale: i === 0 ? 1 : 0, autoAlpha: i === 0 ? 1 : 0 }));
    const first = wordRefs.current[0];
    if (slotRef.current && first) gsap.set(slotRef.current, { width: first.offsetWidth });
    startSpin(0);
    return () => {
      spinTween.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate]);

  // Advance on a timer (paused when the tab is hidden, off under reduced motion).
  useEffect(() => {
    if (words.length < 2) return;
    if (!animate) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [animate, interval, words.length]);

  // Animate each swap.
  const prevIndex = useRef(0);
  useEffect(() => {
    const prev = prevIndex.current;
    if (prev === index) return;
    prevIndex.current = index;
    if (!animate) return;

    const outWord = wordRefs.current[prev];
    const inWord = wordRefs.current[index];
    const outSticker = stickerRefs.current[prev];
    const inSticker = stickerRefs.current[index];
    if (!outWord || !inWord || !outSticker || !inSticker) return;

    spinTween.current?.kill();
    const tl = gsap.timeline();
    // 1. sticker peels off
    tl.to(outSticker, {
      scale: 0.2,
      rotate: '+=35',
      y: -24,
      autoAlpha: 0,
      duration: 0.35,
      ease: 'back.in(2)',
    });
    // 2. word rolls up, slot resizes to the next word
    tl.to(outWord, { yPercent: -110, autoAlpha: 0, duration: 0.5, ease: 'power3.inOut' }, 0.1);
    tl.fromTo(inWord, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.inOut' }, 0.1);
    if (slotRef.current) {
      tl.to(slotRef.current, { width: inWord.offsetWidth, duration: 0.5, ease: 'power3.inOut' }, 0.1);
    }
    // 3. new sticker slaps on
    tl.fromTo(
      inSticker,
      { scale: 0, rotate: -40, y: 10, autoAlpha: 1 },
      { scale: 1, rotate: 0, y: 0, duration: 0.55, ease: 'back.out(2.2)', onComplete: () => startSpin(index) },
      0.45
    );
    tl.set(outSticker, { y: 0, rotate: 0 });

    return () => {
      tl.progress(1).kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, index]);

  function startSpin(i: number) {
    const el = stickerRefs.current[i];
    if (!el || !words[i]?.spin || !animate) return;
    spinTween.current = gsap.to(el, { rotate: '+=360', duration: 6, ease: 'none', repeat: -1 });
  }

  return (
    <h1 className={className} style={style}>
      <span className="sr-only">
        {lead} {words.map((w) => w.word).join(', ')}
      </span>
      <span aria-hidden="true" className="flex flex-col items-start">
        <span>{lead}</span>
        <span className="flex items-center gap-x-[0.2em]">
          <span
            ref={slotRef}
            className="relative inline-block overflow-hidden whitespace-nowrap align-bottom text-[var(--color-accent)]"
            style={{ height: '1.35em', lineHeight: 1.25, paddingBottom: '0.1em' }}
          >
            {words.map((w, i) => (
              <span
                key={w.word}
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className={`${i === 0 ? 'relative' : 'absolute left-0 top-0'} inline-block whitespace-nowrap`}
                style={i === 0 ? undefined : { visibility: 'hidden' }}
              >
                {w.word}
              </span>
            ))}
          </span>
          <span className="relative inline-block" style={{ width: '1.5em', height: '1.1em' }}>
            {words.map((w, i) => (
              <span
                key={w.sticker}
                ref={(el) => {
                  stickerRefs.current[i] = el;
                }}
                className="absolute inset-0 block drop-shadow-[0_3px_6px_rgba(0,0,0,0.18)]"
                style={i === 0 ? undefined : { visibility: 'hidden' }}
              >
                <Image src={w.sticker} alt="" fill sizes="80px" className="object-contain object-left" />
              </span>
            ))}
          </span>
        </span>
      </span>
    </h1>
  );
}
