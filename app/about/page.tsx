import About from '@/components/about/About';
import FooterBottom from '@/components/FooterBottom';
import PhoneAbout from '@/components/phone/PhoneAbout';

export default function AboutPage() {
  return (
    <>
      <div className="desktop:hidden">
        <PhoneAbout />
      </div>
      <div className="hidden [overflow-y:clip] desktop:block">
        <About />
        <footer className="bg-[var(--background)] px-6 pb-12">
          <div className="mx-auto max-w-5xl">
            <FooterBottom />
          </div>
        </footer>
      </div>
    </>
  );
}
