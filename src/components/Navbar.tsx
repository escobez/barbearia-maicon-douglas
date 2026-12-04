import { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { BARBERSHOP_CONFIG } from '../data/barbershopConfig';
import { BarberPoleDivider } from './BarberPoleDivider';

interface NavbarProps {
  onBookingAction: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#localizacao', label: 'Localização' },
] as const;

export function Navbar({ onBookingAction }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onBookingAction();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0A0A0C]/95 backdrop-blur-md border-b border-white/10">
      <BarberPoleDivider heightClass="h-[3px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Logo tipográfico em linha única */}
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="font-display text-lg sm:text-xl font-semibold tracking-[0.06em] text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
        >
          {BARBERSHOP_CONFIG.brandName}{' '}
          <span className="text-[#2563EB] font-normal mx-1" aria-hidden="true">
            |
          </span>{' '}
          <span className="text-[#F8FAFC]/80 font-medium">{BARBERSHOP_CONFIG.brandSuffix}</span>
        </a>

        {/* Zona 2: Links de navegação suave (Desktop) */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#F8FAFC]/80 hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal + Botão Hambúrguer Mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] text-[#F8FAFC] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FAFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Agendar Horário</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-[#141418] text-[#F8FAFC] hover:border-[#2563EB] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile Retrátil */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Menu mobile"
          className="lg:hidden bg-[#141418] border-t border-white/10 px-4 pt-3 pb-5 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-3 rounded-lg text-base font-medium text-[#F8FAFC]/90 hover:text-[#F8FAFC] hover:bg-white/5 transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-white/10">
            <button
              type="button"
              onClick={handleCtaClick}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-[#F8FAFC] text-base font-semibold transition-colors duration-150 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Agendar Horário</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
