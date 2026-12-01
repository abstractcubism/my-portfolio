import Hero from '@/components/homepage/Hero';
import HeroPhotos from '@/components/homepage/HeroPhotos';
import History from '@/components/homepage/HeroHistory';
import TechStack from '@/components/homepage/HeroTechStack';
import Projects from '@/components/homepage/HeroProjects';
import GitHubActivity from '@/components/homepage/GitHubActivity';
import Footer from '@/components/homepage/HeroFooter';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HeroPhotos />
      <TechStack>
        <History />
      </TechStack>
      <Projects />
      <GitHubActivity />
      <Footer />
    </main>
  );
}
