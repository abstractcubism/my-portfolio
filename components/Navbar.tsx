'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LOADED_KEY } from '@/components/LoadAnimation';
import NavDock from '@/components/NavDock';
import PhoneBar from '@/components/phone/PhoneBar';
import { DESKTOP_LAYOUT_QUERY } from '@/lib/desktopLayout';

/** the intro sets this key when it finishes (or is skipped); blocked storage means there is no intro */
function introDone() {
  try {
    return !!sessionStorage.getItem(LOADED_KEY);
  } catch {
    return true;
  }
}

/** Desktop: the sticker dock, on every page from the start. Phones: their own small bar. */
export default function Navbar() {
  const router = useRouter();
  const [isDesktop, setIsDesktop] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_LAYOUT_QUERY);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // wait for the intro, so the stickers don't drop in behind it
  useEffect(() => {
    if (introDone()) {
      setReady(true);
      return;
    }
    const id = setInterval(() => {
      if (!introDone()) return;
      setReady(true);
      clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    router.prefetch('/');
    router.prefetch('/projects');
    router.prefetch('/about');
    router.prefetch('/resume');
  }, [router]);

  return (
    <>
      {/* phones + tablets get their own bar (none on the badge landing) */}
      <div className="desktop:hidden">
        <PhoneBar />
      </div>
      <NavDock visible={isDesktop && ready} />
    </>
  );
}
