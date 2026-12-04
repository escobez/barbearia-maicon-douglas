import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BarberPoleDivider } from './components/BarberPoleDivider';
import { BookingSection } from './components/BookingSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationFooterSection } from './components/LocationFooterSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import {
  BARBERSHOP_CONFIG,
  MAIN_CUT_SERVICES,
  MONTHLY_PLANS,
} from './data/barbershopConfig';
import { toggleAddonSelection, type BookingMode } from './utils/booking';

export default function App() {
  const [bookingMode, setBookingMode] = useState<BookingMode>('avulso');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    MAIN_CUT_SERVICES[0]?.id ?? '',
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    (MONTHLY_PLANS[1] ?? MONTHLY_PLANS[0])?.id ?? '',
  );
  const bookingNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.title = `${BARBERSHOP_CONFIG.fullName} — ${BARBERSHOP_CONFIG.tagline}`;
  }, []);

  const scrollToBooking = () => {
    const bookingEl = document.getElementById('agendamento');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      bookingNameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleSelectMainCutAndScroll = (serviceId: string) => {
    setBookingMode('avulso');
    setSelectedServiceId(serviceId);
    scrollToBooking();
  };

  const handleToggleAddon = (addonId: string) => {
    setBookingMode('avulso');
    setSelectedAddonIds((current) => toggleAddonSelection(current, addonId));
  };

  const handleSelectPlanAndScroll = (planId: string) => {
    setBookingMode('plano');
    setSelectedPlanId(planId);
    scrollToBooking();
  };

  const handleSelectFromGallery = (serviceId?: string, addonId?: string) => {
    setBookingMode('avulso');
    setSelectedServiceId(serviceId ?? MAIN_CUT_SERVICES[0]?.id ?? '');
    if (addonId) {
      setSelectedAddonIds((current) =>
        current.includes(addonId) ? current : [...current, addonId],
      );
    }
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F8FAFC]">
      <Navbar onBookingAction={scrollToBooking} />

      <main>
        <HeroSection onWhatsAppCtaClick={scrollToBooking} />
        <BarberPoleDivider heightClass="h-[4px]" />
        <ServicesSection
          bookingMode={bookingMode}
          selectedServiceId={selectedServiceId}
          selectedAddonIds={selectedAddonIds}
          selectedPlanId={selectedPlanId}
          onSelectMainCut={handleSelectMainCutAndScroll}
          onToggleAddon={handleToggleAddon}
          onSelectPlan={handleSelectPlanAndScroll}
        />
        <AboutSection onBookingAction={scrollToBooking} />
        <GallerySection onSelectFromGallery={handleSelectFromGallery} />
        <BarberPoleDivider heightClass="h-[4px]" />
        <BookingSection
          bookingMode={bookingMode}
          selectedServiceId={selectedServiceId}
          selectedAddonIds={selectedAddonIds}
          selectedPlanId={selectedPlanId}
          onBookingModeChange={setBookingMode}
          onServiceChange={setSelectedServiceId}
          onToggleAddon={handleToggleAddon}
          onPlanChange={setSelectedPlanId}
          nameInputRef={bookingNameInputRef}
        />
        <LocationFooterSection />
      </main>
    </div>
  );
}
