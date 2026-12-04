import { useState } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { BARBERSHOP_CONFIG, SECTIONS_CONTENT } from '../data/barbershopConfig';
import { BarberPoleDivider } from './BarberPoleDivider';

export function LocationFooterSection() {
  const [footerLogoFailed, setFooterLogoFailed] = useState(false);
  const directWhatsAppUrl = `https://wa.me/${BARBERSHOP_CONFIG.whatsappNumber}`;

  return (
    <>
      <section id="localizacao" className="scroll-mt-20 py-20 sm:py-28 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">
              {SECTIONS_CONTENT.locationKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              {SECTIONS_CONTENT.locationHeading}
            </h2>
          </div>

          {/* Card Estruturado com Endereço Real, Horário, WhatsApp, Instagrams e Google Maps */}
          <div className="rounded-xl bg-[#141418] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Informações de Endereço, Horário e Contato */}
            <div className="lg:col-span-5 p-6 sm:p-10 divide-y divide-white/10 flex flex-col justify-center">
              {/* Endereço */}
              <div className="pb-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#93C5FD]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC] tracking-wide">
                    Endereço
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-[#F8FAFC]/95 leading-relaxed">
                    {BARBERSHOP_CONFIG.address}
                  </p>
                  <a
                    href={BARBERSHOP_CONFIG.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#93C5FD] hover:text-[#F8FAFC] transition-colors duration-150"
                  >
                    <span>Ver rota no Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Horário de Funcionamento */}
              <div className="py-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-[#93C5FD]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC] tracking-wide">
                    Horário de Funcionamento
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-[#F8FAFC]/95 tabular-nums">
                    {BARBERSHOP_CONFIG.hours}
                  </p>
                  <p className="mt-1 text-sm text-[#F8FAFC]/60">{BARBERSHOP_CONFIG.hoursNote}</p>
                </div>
              </div>

              {/* WhatsApp e Instagrams */}
              <div className="pt-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-5 h-5 text-[#93C5FD]" aria-hidden="true" />
                </div>
                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC] tracking-wide">
                    WhatsApp e Instagram
                  </h3>

                  <div>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-semibold text-[#F8FAFC] hover:text-[#93C5FD] tabular-nums transition-colors duration-150"
                    >
                      <span>{BARBERSHOP_CONFIG.whatsappDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="space-y-1.5 text-sm">
                    <div>
                      <a
                        href={BARBERSHOP_CONFIG.instagramPrimaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="instagram-primary-link"
                        className="inline-flex items-center gap-2 text-[#F8FAFC]/90 hover:text-[#93C5FD] transition-colors duration-150"
                      >
                        <Instagram className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                        <span>
                          Principal:{' '}
                          <strong className="font-semibold text-[#F8FAFC]">
                            {BARBERSHOP_CONFIG.instagramPrimaryHandle}
                          </strong>
                        </span>
                        <ExternalLink className="w-3 h-3 text-[#93C5FD]" aria-hidden="true" />
                      </a>
                    </div>

                    {BARBERSHOP_CONFIG.instagramBackupHandle && BARBERSHOP_CONFIG.instagramBackupUrl && (
                      <div>
                        <a
                          href={BARBERSHOP_CONFIG.instagramBackupUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="instagram-backup-link"
                          className="inline-flex items-center gap-2 text-[#F8FAFC]/75 hover:text-[#93C5FD] transition-colors duration-150"
                        >
                          <Instagram
                            className="w-4 h-4 text-[#93C5FD]/80 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            Reserva:{' '}
                            <strong className="font-medium text-[#F8FAFC]/90">
                              {BARBERSHOP_CONFIG.instagramBackupHandle}
                            </strong>
                          </span>
                          <ExternalLink className="w-3 h-3 text-[#93C5FD]/80" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa Interativo do Google Maps Incorporado + Botão Direto */}
            <div className="lg:col-span-7 bg-[#0E0E13] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[380px] bg-[#0A0A0C]">
                <iframe
                  title={`Mapa da ${BARBERSHOP_CONFIG.fullName} — ${BARBERSHOP_CONFIG.address}`}
                  src={BARBERSHOP_CONFIG.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full min-h-[340px] sm:min-h-[380px] border-0"
                />
              </div>

              <div className="px-6 py-4 bg-[#0E0E13] border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#F8FAFC]/70">
                  <Navigation className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                  <span>{BARBERSHOP_CONFIG.cityShort}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={BARBERSHOP_CONFIG.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="google-maps-direct-link"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#2563EB] bg-[#1E3A8A]/25 hover:bg-[#1E3A8A]/50 text-[#F8FAFC] text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Abrir no Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
                  </a>
                  <a
                    href="#agendamento"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-[#F8FAFC] text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Agendar Horário
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BarberPoleDivider heightClass="h-[4px]" />

      {/* Rodapé com Emblema da Logo, Links e Instagrams */}
      <footer className="bg-[#0A0A0C] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            {!footerLogoFailed && BARBERSHOP_CONFIG.logoImage && (
              <div className="w-12 h-12 rounded-full bg-[#F8FAFC] p-0.5 border border-[#2563EB]/60 shrink-0 overflow-hidden">
                <img
                  src={BARBERSHOP_CONFIG.logoImage}
                  alt={`Logo ${BARBERSHOP_CONFIG.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setFooterLogoFailed(true)}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            )}
            <div>
              <a
                href="#inicio"
                className="font-display text-lg font-semibold tracking-[0.06em] text-[#F8FAFC] whitespace-nowrap"
              >
                {BARBERSHOP_CONFIG.brandName}{' '}
                <span className="text-[#2563EB] font-normal mx-1" aria-hidden="true">
                  |
                </span>{' '}
                <span className="text-[#F8FAFC]/80 font-medium">
                  {BARBERSHOP_CONFIG.brandSuffix}
                </span>
              </a>
              <p className="mt-1 text-xs text-[#F8FAFC]/55">
                © {new Date().getFullYear()} {BARBERSHOP_CONFIG.copyrightOwner}. Todos os direitos
                reservados.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap lg:flex-nowrap items-center gap-x-4 gap-y-2 text-sm text-[#F8FAFC]/70 whitespace-nowrap"
            >
              <a href="#inicio" className="hover:text-[#F8FAFC] transition-colors duration-150">
                Início
              </a>
              <a href="#servicos" className="hover:text-[#F8FAFC] transition-colors duration-150">
                Serviços
              </a>
              <a href="#sobre" className="hover:text-[#F8FAFC] transition-colors duration-150">
                Sobre
              </a>
              <a href="#galeria" className="hover:text-[#F8FAFC] transition-colors duration-150">
                Galeria
              </a>
              <a
                href="#agendamento"
                className="hover:text-[#F8FAFC] transition-colors duration-150"
              >
                Agendamento
              </a>
              <a
                href="#localizacao"
                className="hover:text-[#F8FAFC] transition-colors duration-150"
              >
                Localização
              </a>
            </nav>

            <div className="flex items-center gap-3 text-xs text-[#93C5FD] shrink-0">
              <a
                href={BARBERSHOP_CONFIG.instagramPrimaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap"
              >
                {BARBERSHOP_CONFIG.instagramPrimaryHandle}
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={BARBERSHOP_CONFIG.instagramBackupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap"
              >
                {BARBERSHOP_CONFIG.instagramBackupHandle}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
