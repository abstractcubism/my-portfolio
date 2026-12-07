'use client';

import { useEffect } from 'react';

// Turns on section snapping (phones only, via CSS) while the home page is mounted.
export default function MobileSnap() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('snap-home');
    return () => html.classList.remove('snap-home');
  }, []);
  return null;
}
