import AboutClient from '@/components/about/AboutClient';
import PhoneAbout from '@/components/phone/PhoneAbout';

export default function AboutPage() {
  return (
    <>
      <div className="desktop:hidden">
        <PhoneAbout />
      </div>
      <div className="hidden desktop:block">
        <AboutClient />
      </div>
    </>
  );
}
