'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import HeroCursorGlow from './HeroCursorGlow';
import HeroTransit, { TransitStrip } from './HeroTransit';

const SCRAMBLE = '0123456789!@#$%^&*<>[]{}ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const TARGET = 'Leah';

export default function Hero() {
  const NAVBAR_HEIGHT = 64;
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [canAnimate, setCanAnimate] = useState(false);
  // Read after mount so server and client render the same markup first
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    // Wait for load animation to complete before starting scramble
    const wasLoaded = sessionStorage.getItem('portfolio-loaded');
    
    if (wasLoaded) {
      // Already visited - animate immediately
      setCanAnimate(true);
    } else {
      // First visit - wait for load animation to finish
      const checkLoaded = setInterval(() => {
        if (sessionStorage.getItem('portfolio-loaded')) {
          setCanAnimate(true);
          clearInterval(checkLoaded);
        }
      }, 100);
      
      return () => clearInterval(checkLoaded);
    }
  }, []);

  useEffect(() => {
    if (!canAnimate || reduceMotion) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];

    TARGET.split('').forEach((finalChar, i) => {
      const delay = 180 + i * 130;
      const duration = 560;
      const tickRate = 38;

      const t = setTimeout(() => {
        const el = letterRefs.current[i];
        if (!el) return;

        const interval = setInterval(() => {
          el.textContent = SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        }, tickRate);
        intervals.push(interval);

        const stop = setTimeout(() => {
          clearInterval(interval);
          if (el) el.textContent = finalChar;
        }, duration);
        timers.push(stop);
      }, delay);

      timers.push(t);
    });

    return () => {
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, [canAnimate, reduceMotion]);

  return (
    <>
    <HeroCursorGlow />
    <section
      id="hero"
      className="relative flex w-full flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
      style={{
        minHeight: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
        marginTop: `${NAVBAR_HEIGHT}px`,
      }}
    >
      {/* Paper texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/></filter><rect width='256' height='256' filter='url(%23p)'/></svg>")`,
          backgroundSize: '256px 256px',
          opacity: 0.072,
          zIndex: 1,
        }}
      />

      {/* The leah line (lg+): bends around the hero */}
      <HeroTransit start={canAnimate} />

      {/* Text Content */}
      <div className="relative z-10 flex-1 w-full px-6 lg:px-[max(2rem,6vw)] max-w-6xl lg:max-w-none mx-auto flex">
        <div className="flex flex-col justify-center lg:justify-start py-12 lg:py-0 lg:pt-[9vh] lg:max-w-[min(34vw,34rem)]">
          <p className="text-base md:text-lg text-[var(--muted-foreground)] tracking-wide">
            hi, i&apos;m
          </p>

          <h1
            className="font-bold leading-none"
            style={{
              fontSize: 'clamp(5rem, min(9vw, 19vh), 11rem)',
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              letterSpacing: '0.03em',
            }}
          >
            {TARGET.split('').map((char, i) => (
              <span
                key={i}
                ref={el => { letterRefs.current[i] = el; }}
                className="text-[var(--color-accent)] inline-block"
                style={{ minWidth: '0.54em', textAlign: 'center' }}
              >
                {char}
              </span>
            ))}
          </h1>

          <h2 className="mt-5 text-xl md:text-[1.6rem] leading-snug font-medium text-[var(--foreground)]">
            data scientist and ai engineer. every stop on the line, i shipped something.
          </h2>

          <div data-no-glow className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-[var(--color-accent)] px-7 py-3.5 font-mono text-[0.8rem] tracking-[0.16em] text-[var(--background)] transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              see my work ↓
            </a>
            <Link
              href="/resume"
              className="rounded-full border-[1.5px] border-[var(--color-accent-muted)] px-7 py-3.5 font-mono text-[0.8rem] tracking-[0.16em] text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)]"
            >
              resume
            </Link>
          </div>

          {/* station-style sign for the line */}
          <div data-no-glow className="mt-7 hidden lg:flex w-fit items-center gap-3 rounded-[0.4rem] bg-[#141413] py-2 pl-2 pr-5 text-[#f8f2e6] shadow-[0_6px_16px_rgba(0,0,0,0.15)]">
            <span
              aria-hidden="true"
              className="grid h-[2.1rem] w-[2.1rem] place-items-center rounded-full bg-[var(--color-accent)] text-[1.15rem] font-bold text-[#f8f2e6]"
            >
              L
            </span>
            <span className="leading-tight">
              <span className="block text-[0.95rem] font-semibold">the leah line</span>
              <span className="block text-[0.72rem] text-[#f8f2e6]/65">new jersey ⇄ your team · hover a stop</span>
            </span>
          </div>

          <TransitStrip />
        </div>
      </div>
    </section>
    </>
  );
}
