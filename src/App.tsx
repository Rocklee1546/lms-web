import { useCallback, useEffect, useRef, useState } from 'react';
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
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyThynkSection } from './components/WhyThynkSection';

const AUTO_POPUP_DELAY_MS = 7000;

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const autoPopupHandledRef = useRef(false);
  const autoTimerRef = useRef<number | null>(null);

  const openContact = useCallback(() => {
    // Mark as handled for this page session so closing doesn't re-trigger the 7s timer
    autoPopupHandledRef.current = true;
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
  }, []);

  // Automatically open Contact Us modal 7 seconds after every fresh page load (no storage suppression)
  useEffect(() => {
    autoTimerRef.current = window.setTimeout(() => {
      if (!autoPopupHandledRef.current) {
        autoPopupHandledRef.current = true;
        setContactOpen(true);
      }
    }, AUTO_POPUP_DELAY_MS);

    return () => {
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FBFF] text-slate-900">
      <Navbar onOpenContact={openContact} />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PlatformSection />
        <OfferingsSection />
        <WhyThynkSection />
        <EcosystemSection />
        <JourneySection />
        <CtaSection onOpenContact={openContact} />
      </main>
      <Footer onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={closeContact} />
      <WhatsAppButton />
    </div>
  );
}

export default App;
