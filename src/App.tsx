import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { PillarsSection } from './components/PillarsSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <SiteHeader />

      <main id="konten-utama">
        <HeroSection />
        <MenuSection />
        <PillarsSection />
        <AboutSection />
        <GallerySection />
        <LocationSection />
        <InstagramSection />
      </main>

      <SiteFooter />
    </MotionConfig>
  );
}

export default App;
