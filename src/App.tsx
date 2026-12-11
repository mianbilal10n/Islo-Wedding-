import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import { CustomCursor, ScrollProgress } from './components/ScrollExperience';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Marquee } from './components/Marquee';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureStyles } from './components/SignatureStyles';
import { WeddingPlanner } from './components/WeddingPlanner';
import { GallerySection } from './components/GallerySection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function IsloWeddingWebsite() {
  const [preselectedOccasion, setPreselectedOccasion] = useState<string>('');
  const [preselectedStyle, setPreselectedStyle] = useState<string>('');

  // Sync canonical link dynamically & initialize Lenis smooth body scrolling
  useEffect(() => {
    const canonical = document.getElementById('canonical-link') as HTMLLinkElement | null;
    if (canonical && typeof window !== 'undefined') {
      canonical.href = `${window.location.origin}${window.location.pathname}`;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#40352F]">
      <ScrollProgress />
      <CustomCursor />

      {/* Section 01: Luxury Navbar */}
      <Navbar />

      <main>
        {/* Section 02: Cinematic Wedding Hero */}
        <HeroSection />

        {/* Section 03: Wedding Occasions Marquee */}
        <Marquee />

        {/* Section 04: Our Wedding Philosophy */}
        <AboutSection />

        {/* Section 05: Wedding Planning Services */}
        <ServicesSection
          onSelectService={(occasionHint) => {
            if (occasionHint) setPreselectedOccasion(occasionHint);
          }}
        />

        {/* Section 06: Signature Wedding Styles */}
        <SignatureStyles
          onExploreStyle={(styleId) => {
            setPreselectedStyle(styleId);
          }}
        />

        {/* Section 07: Plan Your Wedding Interactive Planner */}
        <WeddingPlanner
          preselectedOccasion={preselectedOccasion}
          preselectedStyle={preselectedStyle}
        />

        {/* Section 08: Wedding Portfolio */}
        <GallerySection />

        {/* Section 09: Before & After Wedding Transformation */}
        <BeforeAfterSlider />

        {/* Section 10: Why Choose Islo Wedding */}
        <WhyChooseUs />

        {/* Section 11: How It Works */}
        <ProcessSection />

        {/* Section 12: Client Testimonials */}
        <Testimonials />

        {/* Section 13: Frequently Asked Questions */}
        <FAQSection />

        {/* Section 14: Instagram Showcase (Conditional) */}
        <InstagramSection />

        {/* Section 15: Contact & Location */}
        <ContactSection />
      </main>

      {/* Section 16: Luxury Footer */}
      <Footer />

      {/* Floating WhatsApp Conversion System */}
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <IsloWeddingWebsite />
    </LanguageProvider>
  );
}
