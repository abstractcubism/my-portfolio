'use client';

import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ZIGZAG =
  'conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/.9rem 51% repeat-x, linear-gradient(#000,#000) top/100% 50% no-repeat';

const LINKS = [
  { k: 'EMAIL', v: 'leahhamiltonjobs@gmail.com', href: 'mailto:leahhamiltonjobs@gmail.com' },
  { k: 'LINKEDIN', v: '/in/leahhami', href: 'https://www.linkedin.com/in/leahhami' },
  { k: 'GITHUB', v: '/abstractcubism', href: 'https://github.com/abstractcubism' },
  { k: 'RÉSUMÉ', v: 'view →', href: '/resume' },
];

/**
 * Footer receipt: a little ticket printer that prints Leah's info + contact
 * links as you reach the bottom of the page (desktop only).
 */
export default function FooterReceipt() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_LAYOUT_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
        const paper = ref.current?.querySelector<HTMLElement>('[data-paper]');
        if (!paper) return;
        // prints out in little steps, like a real thermal printer
        gsap.fromTo(
          paper,
          { yPercent: -100 },
          {
            yPercent: 0,
            ease: 'steps(14)',
            scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom bottom', scrub: 0.4 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="absolute right-[6vw] top-10 z-20 hidden w-[22rem] desktop:block">
      {/* the printer */}
      <div className="relative z-10 rounded-[0.9rem] bg-[#3a3631] px-5 pb-3 pt-3 shadow-[0_0.6rem_1.2rem_rgba(40,30,20,0.3)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.6rem] tracking-[0.3em] text-[#d8d2c4]">THE LEAH CAFÉ · RECEIPTS</span>
          <span className="h-2 w-2 rounded-full bg-[#8fd16a] shadow-[0_0_6px_#8fd16a]" />
        </div>
        <div className="mt-2.5 h-[0.45rem] rounded-full bg-[#141210] shadow-[inset_0_2px_3px_rgba(0,0,0,0.7)]" />
      </div>
      {/* paper comes out of the slot */}
      <div className="-mt-2 overflow-hidden px-3 pt-2">
        <div
          data-paper
          className="bg-[#fbfaf3] px-6 pb-8 pt-5 font-mono text-[0.78rem] text-[#2b2a26] [filter:drop-shadow(0_0.5rem_0.8rem_rgba(60,35,10,0.2))]"
          style={{ WebkitMask: ZIGZAG, mask: ZIGZAG }}
        >
          <div className="text-center text-[1.6rem] font-semibold italic leading-none" style={{ fontFamily: 'var(--font-display)' }}>
            the leah café
          </div>
          <div className="mt-1 text-center text-[0.6rem] tracking-[0.24em] text-[#6b6860]">ORDER FOR: YOU</div>
          <div className="my-3 border-t-2 border-dotted border-[#9a968c]" />
          <div className="font-bold">1 × LEAH HAMILTON</div>
          <div className="mt-1 pl-4 text-[0.72rem] leading-snug text-[#4a4842]">
            + cs + business analytics, rutgers &apos;27
            <br />+ open to: swe · data · ai eng
          </div>
          <div className="my-3 border-t-2 border-dotted border-[#9a968c]" />
          {LINKS.map(({ k, v, href }) => (
            <a
              key={k}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex justify-between gap-3 leading-[1.8] hover:text-[#3d6b2f]"
            >
              <span>{k}</span>
              <span className="truncate text-[#3d6b2f]">{v}</span>
            </a>
          ))}
          <div className="my-3 border-t-2 border-dotted border-[#9a968c]" />
          <div className="text-center text-[0.6rem] tracking-[0.3em] text-[#6b6860]">— THANKS FOR STOPPING BY —</div>
        </div>
      </div>
    </div>
  );
}
