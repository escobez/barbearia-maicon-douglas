import { useState } from 'react';
import { ArrowRight, Scissors } from 'lucide-react';
import { ABOUT_CONTENT, BARBERSHOP_CONFIG } from '../data/barbershopConfig';

interface AboutSectionProps {
  onBookingAction?: () => void;
}

export function AboutSection({ onBookingAction }: AboutSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="sobre" className="scroll-mt-20 py-20 sm:py-28 bg-[#141418]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Coluna Esquerda: Foto Real do Barbeiro */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[440px] sm:min-h-[520px] lg:h-full rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0C]">
              {!portraitFailed && BARBERSHOP_CONFIG.barberPortraitImage ? (
                <img
                  src={BARBERSHOP_CONFIG.barberPortraitImage}
                  alt={`${ABOUT_CONTENT.barberName} — ${ABOUT_CONTENT.barberSpecialty}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#141418] to-[#0A0A0C]">
                  <Scissors className="w-12 h-12 text-[#2563EB]/70 mb-4" aria-hidden="true" />
                  <p className="font-display text-lg text-[#F8FAFC]">{ABOUT_CONTENT.barberName}</p>
                </div>
              )}

              {/* Legenda editorial discreta sobre scrim */}
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/80 to-transparent">
                <p className="font-display text-xl font-semibold text-[#F8FAFC] tracking-wide">
                  {ABOUT_CONTENT.barberName}
                </p>
                <p className="text-sm text-[#F8FAFC]/80">{ABOUT_CONTENT.barberSpecialty}</p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Biografia Oficial e Pilares */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">{ABOUT_CONTENT.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              {ABOUT_CONTENT.heading}
            </h2>

            {/* Bio oficial editável pelo CMS */}
            <div className="mt-6 rounded-xl bg-[#0A0A0C] border border-white/10 p-6 space-y-2.5">
              <p className="text-base sm:text-lg font-semibold text-[#F8FAFC] leading-relaxed">
                {ABOUT_CONTENT.bioHeadline}
              </p>
              <p className="text-sm sm:text-base text-[#F8FAFC]/80 leading-relaxed">
                {ABOUT_CONTENT.bioText}
              </p>
              <div>
                <a
                  href="#agendamento"
                  data-testid="about-booking-link"
                  onClick={(event) => {
                    if (onBookingAction) {
                      event.preventDefault();
                      onBookingAction();
                    }
                  }}
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#93C5FD] hover:text-[#F8FAFC] underline underline-offset-4 decoration-[#2563EB] hover:decoration-[#F8FAFC] transition-colors duration-150 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <span>{ABOUT_CONTENT.bioLinkText}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Pilares separados por divisórias sutis */}
            {ABOUT_CONTENT.pillars.length > 0 && (
              <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
                {ABOUT_CONTENT.pillars.map((pillar, index) => (
                  <div
                    key={`${pillar.number}-${index}`}
                    className="py-5 flex items-start gap-4"
                  >
                    <span className="font-display text-lg font-semibold text-[#2563EB] tabular-nums shrink-0 mt-0.5">
                      {pillar.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F8FAFC] tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#F8FAFC]/75 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
