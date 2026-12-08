'use client';

import { usePathname } from 'next/navigation';
import NightShade from './NightShade';

/**
 * Pages other than home don't have their own café scenes yet, so after hours
 * they just get the dusk wash over the whole page (under the navs, z-50).
 */
export default function PageNightShade() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return <NightShade fixed className="z-40" />;
}
