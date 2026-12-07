import Hero from '@/components/homepage/Hero';
import DesktopProjects from '@/components/homepage/DesktopProjects';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import Projects from '@/components/homepage/HeroProjects';
import Footer from '@/components/homepage/HeroFooter';

export default function HomePage() {
  return (
    <main className="desktop:flex desktop:flex-col">
      <Hero />
      <div className="desktop:order-2">
        <TechStack>
          <History />
        </TechStack>
      </div>
      <section id="projects" className="desktop:order-1 desktop:scroll-mt-20">
        <DesktopProjects />
        <Projects />
      </section>
      <div className="desktop:order-3">
        <Footer />
      </div>
    </main>
  );
}
