import { useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { BrandsAndEquipment } from './components/BrandsAndEquipment';
import { CasesGallery } from './components/CasesGallery';
import { ContactsSection } from './components/ContactsSection';
import { CostCalculator } from './components/CostCalculator';
import { DemoThemeBar } from './components/DemoThemeBar';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrivacyModal } from './components/PrivacyModal';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ServicePackages } from './components/ServicePackages';
import { WorkProcess } from './components/WorkProcess';
import { siteConfig } from './config/siteConfig';
import type { BookingPrefill, ThemePreset } from './types/config';

const VALID_THEMES: ThemePreset[] = ['cobalt', 'racing-green', 'crimson', 'bronze'];

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showDemoBar, setShowDemoBar] = useState(false);
  const [theme, setTheme] = useState<ThemePreset>(siteConfig.brand.themePreset);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === '1') {
      setShowDemoBar(true);
    }
    const queryTheme = params.get('theme') as ThemePreset | null;
    if (queryTheme && VALID_THEMES.includes(queryTheme)) {
      setTheme(queryTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const handleOpenBooking = (prefill?: BookingPrefill) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F7F7F8]">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <ServicePackages onOpenBooking={handleOpenBooking} />
        <ServiceCatalog onOpenBooking={handleOpenBooking} />
        <BrandsAndEquipment />
        <CostCalculator onOpenBooking={handleOpenBooking} />
        <CasesGallery onOpenBooking={handleOpenBooking} />
        <WorkProcess />
        <ReviewsSection />
        <FaqSection />
        <ContactsSection onOpenBooking={handleOpenBooking} />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <BookingModal
        isOpen={bookingOpen}
        prefill={bookingPrefill}
        onClose={() => setBookingOpen(false)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      {showDemoBar && <DemoThemeBar currentTheme={theme} onChangeTheme={setTheme} />}
    </div>
  );
}

export default App;
