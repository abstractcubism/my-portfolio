import Hero from '@/components/homepage/Hero';
import LandingWall from '@/components/homepage/LandingWall';
import Footer from '@/components/homepage/HeroFooter';

/* Desktop: one café wall, hero → experience → out & about → projects → skills.
   Phones (anything that isn't the `desktop` variant) only get the badge
   landing: no scrolling, the lanyard and the links are the whole page. */
export default function HomePage() {
  return (
    <main>
      <LandingWall>
        <Hero />
      </LandingWall>
      <div className="hidden desktop:block">
        <Footer />
      </div>
    </main>
  );
}
