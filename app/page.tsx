import Hero from '@/components/homepage/Hero';
import HeroGallery from '@/components/homepage/HeroGallery';
import DesktopProjects from '@/components/homepage/DesktopProjects';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import Projects from '@/components/homepage/HeroProjects';
import Footer from '@/components/homepage/HeroFooter';

/* Phones (anything that isn't the `desktop` variant) only get the badge
   landing: no scrolling, the lanyard and the links are the whole page. */
export default function HomePage() {
  return (
    <main className="desktop:flex desktop:flex-col">
      <div className="contents desktop:block">
        <HeroGallery>
          <Hero />
        </HeroGallery>
      </div>
      <div className="hidden desktop:order-2 desktop:block">
        <TechStack>
          <History />
        </TechStack>
      </div>
      <section id="projects" className="hidden desktop:order-1 desktop:block">
        <DesktopProjects />
        <Projects />
      </section>
      <div className="hidden desktop:order-3 desktop:block">
        <Footer />
      </div>
    </main>
  );
}
