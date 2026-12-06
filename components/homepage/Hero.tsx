'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import HeroCursorGlow from './HeroCursorGlow';
import Typewriter from 'typewriter-effect';
import HeroTransit, { TransitStrip, type Shape } from './HeroTransit';

const SCRAMBLE = '0123456789!@#$%^&*<>[]{}ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const TARGET = 'Leah';

export default function Hero() {
  const NAVBAR_HEIGHT = 64;
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [canAnimate, setCanAnimate] = useState(false);
  // TEMP while Leah picks a shape: ?line=loop|switchback|frame|stairs
  const [shape, setShape] = useState<Shape>('loop');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('line');
    if (q === 'switchback' || q === 'frame' || q === 'stairs' || q === 'loop') setShape(q);
  }, []);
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
      <HeroTransit key={shape} start={canAnimate} shape={shape} />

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

          <h2 className="mt-4 text-xl md:text-[1.6rem] leading-snug text-[var(--muted-foreground)] flex flex-wrap items-center gap-x-2">
            <span>your next</span>
            {reduceMotion ? (
              <span className="text-[var(--foreground)]">data scientist.</span>
            ) : (
              <span className="text-[var(--foreground)]">
                <Typewriter
                  options={{
                    strings: ['data scientist.', 'ai engineer.', 'software engineer.', 'intern.'],
                    autoStart: true,
                    loop: true,
                    delay: 50,
                    deleteSpeed: 30,
                    wrapperClassName: 'inline-block',
                    cursorClassName: 'inline-block',
                  }}
                />
              </span>
            )}
          </h2>
          <p className="mt-2 text-base md:text-lg text-[var(--muted-foreground)]">every stop on the line, i shipped something.</p>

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

          {/* ticket stub for the line, scrapbook style */}
          <div data-no-glow className="mt-7 hidden lg:[@media(min-height:780px)]:flex w-fit rotate-[-1.5deg] items-stretch bg-[#fffdf8] shadow-[0_6px_14px_rgba(60,45,20,0.14)]">
            <div className="flex items-center gap-3 py-2.5 pl-3 pr-5">
              <span
                aria-hidden="true"
                className="grid h-[2.1rem] w-[2.1rem] place-items-center rounded-full bg-[var(--color-accent)] text-[1.1rem] font-bold text-[#f8f2e6]"
              >
                L
              </span>
              <span className="leading-tight">
                <span className="block font-[family-name:var(--font-display)] text-[1.35rem] font-bold italic text-[var(--color-accent)]">the leah line</span>
                <span className="block font-mono text-[0.66rem] tracking-wide text-[#77726a]">new jersey → your team · hover a stop</span>
              </span>
            </div>
            <div aria-hidden="true" className="flex items-center border-l-2 border-dashed border-[#d9cfbd] px-3 font-mono text-[0.6rem] tracking-[0.2em] text-[#77726a] [writing-mode:vertical-rl]">
              ADMIT ONE
            </div>
          </div>

          <TransitStrip />
        </div>
      </div>
    </section>
    </>
  );
}
