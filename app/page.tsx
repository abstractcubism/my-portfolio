import Hero from '@/components/homepage/Hero';
import HeroGallery from '@/components/homepage/HeroGallery';
import DesktopProjects from '@/components/homepage/DesktopProjects';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import SkillsPantry from '@/components/homepage/SkillsPantry';
import Projects from '@/components/homepage/HeroProjects';
import OutAndAbout from '@/components/homepage/OutAndAbout';
import Footer from '@/components/homepage/HeroFooter';

export default function HomePage() {
  return (
    <main className="desktop:flex desktop:flex-col">
      <div className="contents desktop:block">
        <HeroGallery>
          <Hero />
        </HeroGallery>
      </div>
      <div className="desktop:order-2">
        <div className="desktop:hidden">
          <TechStack>
            <History />
          </TechStack>
        </div>
        <div className="hidden desktop:block">
          <SkillsPantry />
        </div>
      </div>
      <section id="projects" className="desktop:order-1">
        <DesktopProjects />
        <Projects />
      </section>
      <div className="hidden desktop:order-1 desktop:block">
        <OutAndAbout />
      </div>
      <div className="desktop:order-3">
        <Footer />
      </div>
    </main>
  );
}
