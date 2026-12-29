import About from '@/components/about/About';
import AboutClient from '@/components/about/AboutClient';
import FooterBottom from '@/components/FooterBottom';

export default function AboutPage() {
  return (
    <>
      {/* phones keep their own page */}
      <div className="[overflow-y:clip] desktop:hidden">
        <About />
        <footer className="bg-[var(--background)] px-6 pb-12">
          <div className="mx-auto max-w-5xl">
            <FooterBottom />
          </div>
        </footer>
      </div>
      <div className="hidden desktop:block">
        <AboutClient />
      </div>
    </>
  );
}
