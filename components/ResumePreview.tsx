'use client';

import { useEffect, useState } from 'react';
import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';

export default function ResumePreview({ src }: { src: string }) {
  const [showFrame, setShowFrame] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_LAYOUT_QUERY);
    const update = () => setShowFrame(desktop.matches);
    update();
    desktop.addEventListener('change', update);
    return () => desktop.removeEventListener('change', update);
  }, []);

  if (!showFrame) {
    return (
      <div className="flex h-[calc(100dvh-7.75rem)] min-h-[45rem] w-full items-center justify-center bg-white">
        <div className="h-12 w-48 animate-pulse rounded-full bg-[var(--border)]" />
      </div>
    );
  }

  return (
    <iframe
      title="Resume PDF preview"
      src={src}
      className="h-[calc(100dvh-7.75rem)] min-h-[45rem] w-full bg-white"
    />
  );
}
