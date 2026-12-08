import Hero from '@/components/homepage/Hero';
import LandingWall from '@/components/homepage/LandingWall';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import Projects from '@/components/homepage/HeroProjects';
import Footer from '@/components/homepage/HeroFooter';

export default function HomePage() {
  return (
    <main>
      {/* desktop: one café wall, hero → experience → out & about → projects → skills */}
      <LandingWall>
        <Hero />
      </LandingWall>
      {/* phones keep their own stack */}
      <div className="desktop:hidden">
        <TechStack>
          <History />
        </TechStack>
        <section id="projects-phone">
          <Projects />
        </section>
      </div>
      <Footer />
    </main>
  );
}
