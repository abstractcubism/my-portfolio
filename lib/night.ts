'use client';

/*
 * After-hours mode: the café with the lights pulled off and the neon on.
 * State lives on <html data-night>, so CSS can react before React hydrates
 * (lib/nightBoot.ts restores it before first paint). Only desktop has
 * the switch; phones always stay in day mode.
 */

import { useSyncExternalStore } from 'react';

const KEY = 'cafe-lights';
const ATTR = 'data-night';


function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] });
  return () => mo.disconnect();
}

const read = () => document.documentElement.hasAttribute(ATTR);

export function useNight() {
  return useSyncExternalStore(subscribe, read, () => false);
}

let audio: AudioContext | null = null;

/** the little "tk-tk" of a pull chain: two short clicks */
function click(night: boolean) {
  try {
    audio ??= new AudioContext();
    const ctx = audio;
    [0, 0.07].forEach((at, i) => {
      const t = ctx.currentTime + at;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime((night ? 1500 : 1900) - i * 400, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.06, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);
    });
  } catch {
    /* no audio, no problem */
  }
}

export function toggleNight() {
  const html = document.documentElement;
  const night = !html.hasAttribute(ATTR);
  html.toggleAttribute(ATTR, night);
  try {
    localStorage.setItem(KEY, night ? 'off' : 'on');
  } catch {}
  click(night);
}
