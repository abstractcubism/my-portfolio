'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Typewriter from 'typewriter-effect';
import HeroCursorGlow from './HeroCursorGlow';

const AsciiCube = dynamic(() => import('./AsciiCube'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[22rem] w-[22rem] rounded-full border border-[var(--border)] bg-[var(--color-accent-subtle)]/50 blur-[2px]"
    />
  ),
});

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
      className="relative w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)] md:h-[calc(82vh-64px)] md:min-h-[560px]"
      style={{ marginTop: `${NAVBAR_HEIGHT}px` }}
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

      {/* ASCII Cube — hidden on mobile so text has room */}
      <div className="hidden md:flex absolute right-0 top-0 h-full w-[65%] items-center justify-center overflow-hidden z-[6]">
        <AsciiCube />
      </div>

      {/* Text Content */}
      <div className="max-w-6xl mx-auto h-full px-6">
        <div
          className="relative z-10 flex flex-col justify-center h-full pt-16 pb-12 md:py-0 md:max-w-[42vw]"
        >
          <p className="text-base md:text-lg text-[var(--muted-foreground)]  tracking-wide">
            hi, i&apos;m
          </p>

          <h1
            className="font-bold leading-none mb-6"
            style={{
              fontSize: 'clamp(5rem, 9vw, 10rem)',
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

          <h2 className="text-xl md:text-2xl text-[var(--muted-foreground)] flex flex-wrap items-center gap-x-2">
            <span>your next</span>
            {reduceMotion ? (
              <span>AI engineer.</span>
            ) : (
            <Typewriter
              options={{
                strings: 'AI engineer.',
                autoStart: true,
                loop: false,
                delay: 50,
                wrapperClassName: 'inline-block',
                cursorClassName: 'inline-block',
              }}
            />
            )}
          </h2>

          <p className="mt-5 text-[15px] md:text-base leading-relaxed text-[var(--muted-foreground)] max-w-md">
            Leah Hamilton &middot; Computer Science + Business Analytics at Rutgers, class of 2027
          </p>

          <div data-no-glow className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-3 font-mono text-[13px] tracking-wide text-[var(--background)] transition-opacity duration-200 hover:opacity-85"
            >
              see my work &darr;
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-accent)] px-6 py-3 font-mono text-[13px] tracking-wide text-[var(--color-accent)] transition-colors duration-200 hover:bg-[var(--color-accent)] hover:text-[var(--background)]"
            >
              resume
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
