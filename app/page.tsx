import Hero from '@/components/homepage/Hero';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import Projects from '@/components/homepage/HeroProjects';
import Footer from '@/components/homepage/HeroFooter';
import MobileSnap from '@/components/homepage/MobileSnap';

export default function HomePage() {
  return (
    <main>
      <MobileSnap />
      <Hero />
      <TechStack>
        <History />
      </TechStack>
      <Projects />
      <Footer />
    </main>
  );
}
