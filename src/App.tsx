import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { CtaSection } from './components/CtaSection';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OfferingsSection } from './components/OfferingsSection';
import { PlatformSection } from './components/PlatformSection';
import { WhyThynkSection } from './components/WhyThynkSection';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FBFF] text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PlatformSection />
        <OfferingsSection />
        <WhyThynkSection />
        <EcosystemSection />
        <JourneySection />
        <CtaSection onOpenContact={() => setContactOpen(true)} />
      </main>
      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
