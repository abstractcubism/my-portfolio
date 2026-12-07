import Hero from '@/components/homepage/Hero';
import Gallery from '@/components/homepage/HeroGallery';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import Projects from '@/components/homepage/HeroProjects';
import Footer from '@/components/homepage/HeroFooter';

export default function HomePage() {
  return (
    <main>
      <Gallery>
        <Hero />
      </Gallery>
      <Projects />
      <TechStack>
        <History />
      </TechStack>
      <Footer />
    </main>
  );
}
