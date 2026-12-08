'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useRef, useState } from 'react';
import Typewriter from 'typewriter-effect';
import HeroCafe from './HeroCafe';
import MachineScreen from './MachineScreen';
import NightShade, { WARM } from '@/components/night/NightShade';
import NeonSign from '@/components/night/NeonSign';
import StringLights from '@/components/night/StringLights';
import PullChain from '@/components/night/PullChain';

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
    <section
      id="hero"
      className="relative mt-[64px] h-[calc(100vh-64px)] w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)] desktop:lg:mt-16 desktop:lg:flex desktop:lg:h-[calc(100vh-4rem)] desktop:lg:flex-col"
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
      <div className="hidden md:flex desktop:lg:hidden absolute right-0 top-0 h-full w-[65%] items-center justify-center overflow-hidden z-[6]">
        <AsciiCube />
      </div>


      {/* the leah café (lg+): order rail, espresso machine, pastry case */}
      <HeroCafe start={canAnimate} machineScreen={<MachineScreen />} />

      {/* after hours: dusk over the café, light only where something glows */}
      <NightShade
        className="z-[8] hidden desktop:lg:block"
        glows={[
          { x: 'calc(35vw + 4rem)', y: 'calc(18vh + 2.7rem)', r: '4.5rem', rgb: WARM, strength: 0.9 },
          { x: 'calc(44vw + 4rem)', y: 'calc(12vh + 2.7rem)', r: '4.5rem', rgb: WARM, strength: 0.9 },
          { x: '43vw', y: '50%', r: '6rem', rgb: '110,255,100', strength: 0.4 },
          { x: '83.5vw', y: '68%', r: '9rem', rgb: '255,228,180', strength: 0.32 },
        ]}
      />
      <div className="hidden desktop:lg:block">
        <StringLights className="left-[50vw] right-[5vw] top-[5.5vh] z-[9] h-[3.2vh]" bulbs={15} sag={0.7} swags={3} />
        <NeonSign className="left-[72vw] top-[27vh] z-[9]" />
      </div>
      {/* the light switch: a pull chain on HeroCafe's low lamp (left 35vw, cord 18vh), above the shade */}
      <PullChain className="z-[11] hidden desktop:lg:flex" style={{ left: 'calc(35vw + 4rem + 1.05rem)', top: 'calc(18vh + 2.15rem)' }} />

      {/* Text Content */}
      <div className="max-w-6xl mx-auto h-full px-6 desktop:lg:pointer-events-none desktop:lg:relative desktop:lg:z-10 desktop:lg:flex desktop:lg:h-auto desktop:lg:w-full desktop:lg:max-w-none desktop:lg:flex-1 desktop:lg:px-[max(2rem,6vw)]">
        <div
          className="relative z-10 flex flex-col justify-center h-full md:max-w-[42vw] desktop:lg:pointer-events-auto desktop:lg:h-auto desktop:lg:max-w-[min(34vw,34rem)] desktop:lg:justify-start desktop:lg:pt-[9vh]"
        >
          <p data-hero-copy className="text-base md:text-lg text-[var(--muted-foreground)]  tracking-wide">
            hi, i&apos;m
          </p>

          <h1
            data-hero-name
            className="mb-6 text-[clamp(5rem,9vw,10rem)] font-bold leading-none desktop:lg:mb-4 desktop:lg:text-[clamp(5rem,min(9vw,19vh),11rem)]"
            style={{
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

          <h2 data-hero-copy className="text-xl md:text-2xl text-[var(--muted-foreground)] flex flex-wrap items-center gap-x-2">
            <span>your next</span>
            {reduceMotion ? (
              <span>software engineer.</span>
            ) : (
            <Typewriter
              options={{
                strings: [
                  'software engineer.',
                  'data scientist.',
                  'AI engineer.',
                  'intern.',
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
                wrapperClassName: 'inline-block',
                cursorClassName: 'inline-block',
              }}
            />
            )}
          </h2>
        </div>
      </div>
      <div className="relative z-20 hidden w-full px-[max(2rem,6vw)] pb-6 pt-4 desktop:lg:block">
        <a href="#projects" data-no-glow aria-label="scroll to projects" className="group inline-flex flex-col items-center gap-1.5 text-[#fffdf8]">
          <span aria-hidden="true" className="relative block h-[2.6rem] w-[1.6rem] rounded-full border-2 border-current opacity-80 transition-opacity group-hover:opacity-100">
            <span className="absolute left-1/2 top-[0.45rem] h-[0.5rem] w-[0.2rem] -translate-x-1/2 rounded-full bg-current motion-safe:animate-[scroll-cue_1.6s_ease-in-out_infinite]" />
          </span>
          <span className="font-mono text-[0.62rem] tracking-[0.22em] opacity-80">SCROLL</span>
        </a>
      </div>
    </section>
    </>
  );
}
