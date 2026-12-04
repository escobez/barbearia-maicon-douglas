import { useState } from 'react';
import { ArrowDownRight, MessageCircle, Scissors } from 'lucide-react';
import { BARBERSHOP_CONFIG, HERO_CONTENT } from '../data/barbershopConfig';

interface HeroSectionProps {
  onWhatsAppCtaClick: () => void;
}

export function HeroSection({ onWhatsAppCtaClick }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [logoImgFailed, setLogoImgFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="relative min-h-[88vh] lg:min-h-[820px] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#0A0A0C]"
    >
      {/* Imagem de fundo em alta resolução */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {!heroImgFailed && BARBERSHOP_CONFIG.heroImage ? (
          <img
            src={BARBERSHOP_CONFIG.heroImage}
            alt={`Interior moderno da ${BARBERSHOP_CONFIG.fullName} com cadeiras de couro e iluminação quente`}
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.01]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#141418] via-[#0A0A0C] to-[#1E3A8A]/30 flex items-center justify-center">
            <Scissors className="w-24 h-24 text-white/10" />
          </div>
        )}

        {/* Scrim de contraste medido para legibilidade WCAG AA sobre fotografia */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/85 to-[#0A0A0C]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-[#0A0A0C]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-3xl">
            {/* Emblema discreto da logo no Hero (mobile/tablet acima, desktop integrado) */}
            <div className="flex items-center gap-4 mb-6">
              {!logoImgFailed && BARBERSHOP_CONFIG.logoImage && (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F8FAFC] p-1 border-2 border-[#2563EB]/70 shadow-lg shrink-0 overflow-hidden">
                  <img
                    src={BARBERSHOP_CONFIG.logoImage}
                    alt={`Logo ${BARBERSHOP_CONFIG.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoImgFailed(true)}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              )}

              <div>
                <p className="text-sm font-medium tracking-wide text-[#93C5FD] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-0.5">
                  <span>{BARBERSHOP_CONFIG.fullName}</span>
                  <span className="hidden sm:inline text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#F8FAFC]/80">{BARBERSHOP_CONFIG.tagline}</span>
                </p>
                <p className="mt-1 text-xs text-[#F8FAFC]/60">
                  {BARBERSHOP_CONFIG.cityShort} · {BARBERSHOP_CONFIG.hours}
                </p>
              </div>
            </div>

            {/* Título principal de alto impacto */}
            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.65rem)] font-bold leading-[1.1] tracking-tight text-[#F8FAFC] [text-wrap:balance] mb-6">
              {HERO_CONTENT.headlineLine1}
              <br />
              {HERO_CONTENT.headlineLine2}
            </h1>

            {/* Subtítulo persuasivo */}
            <p className="text-base sm:text-lg text-[#F8FAFC]/80 leading-relaxed max-w-2xl mb-9">
              {HERO_CONTENT.subtitle}
            </p>

            {/* CTAs principais */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onWhatsAppCtaClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] text-[#F8FAFC] text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FAFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{HERO_CONTENT.primaryCtaLabel}</span>
              </button>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#2563EB] bg-[#1E3A8A]/25 hover:bg-[#1E3A8A]/50 text-[#F8FAFC] text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
              >
                <span>{HERO_CONTENT.secondaryCtaLabel}</span>
                <ArrowDownRight className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Faixa de diferenciais editoriais sem caixas empilhadas */}
        {HERO_CONTENT.highlights.length > 0 && (
          <div className="mt-16 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl">
            {HERO_CONTENT.highlights.map((highlight) => (
              <div key={highlight.title}>
                <p className="font-display text-lg font-semibold text-[#F8FAFC] tracking-wide">
                  {highlight.title}
                </p>
                <p className="mt-1.5 text-sm text-[#F8FAFC]/70 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
