import Hero from '@/components/homepage/Hero';
import HeroGallery from '@/components/homepage/HeroGallery';
import DesktopProjects from '@/components/homepage/DesktopProjects';
import { MobileExperiencePreview } from '@/components/about/AboutHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import { MobileProjectsMenu } from '@/components/mobile/MobileProjects';
import Footer from '@/components/homepage/HeroFooter';

export default function HomePage() {
  return (
    <main className="desktop:flex desktop:flex-col">
      <div className="contents desktop:block">
        <HeroGallery>
          <Hero />
        </HeroGallery>
      </div>
      <section id="projects" className="desktop:order-1">
        <DesktopProjects />
        <MobileProjectsMenu onHome />
      </section>
      <div className="desktop:order-2">
        <MobileExperiencePreview />
        <TechStack />
      </div>
      <div className="desktop:order-3">
        <Footer />
      </div>
    </main>
  );
}
