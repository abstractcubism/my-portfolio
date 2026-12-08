'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Marks <html data-route-home> on the landing page. After hours, home recolors
 * scene by scene ([data-night-scene]); every other page recolors as a whole
 * (see the night block at the end of globals.css).
 */
export default function RouteMark() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.toggleAttribute('data-route-home', pathname === '/');
  }, [pathname]);
  return null;
}
