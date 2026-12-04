import { useState } from 'react';
import {
  Check,
  Clock,
  Crown,
  Droplets,
  Flame,
  Plus,
  Scissors,
  Sparkles,
  User,
  Wind,
} from 'lucide-react';
import {
  ADDON_SERVICES,
  MAIN_CUT_SERVICES,
  MONTHLY_PLANS,
  SECTIONS_CONTENT,
  SERVICE_FILTERS,
  SMOOTHING_BOTOX_SERVICES,
  type BarbershopService,
  type ServiceSectionFilter,
} from '../data/barbershopConfig';
import { getVisibleServiceGroups, type BookingMode } from '../utils/booking';

interface ServicesSectionProps {
  bookingMode: BookingMode;
  selectedServiceId: string;
  selectedAddonIds: string[];
  selectedPlanId: string;
  onSelectMainCut: (serviceId: string) => void;
  onToggleAddon: (addonId: string) => void;
  onSelectPlan: (planId: string) => void;
}

function ServiceIcon({ iconKey }: { iconKey: BarbershopService['iconKey'] }) {
  const iconProps = { className: 'w-5 h-5 text-[#93C5FD]', 'aria-hidden': true as const };
  switch (iconKey) {
    case 'scissors':
      return <Scissors {...iconProps} />;
    case 'flame':
      return <Flame {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'droplets':
      return <Droplets {...iconProps} />;
    case 'user':
      return <User {...iconProps} />;
    case 'wind':
      return <Wind {...iconProps} />;
  }
}

export function ServicesSection({
  bookingMode,
  selectedServiceId,
  selectedAddonIds,
  selectedPlanId,
  onSelectMainCut,
  onToggleAddon,
  onSelectPlan,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceSectionFilter>('todos');
  const { showCuts, showAddons, showSmoothingBotox, showPlans } =
    getVisibleServiceGroups(activeFilter);

  return (
    <section id="servicos" className="scroll-mt-20 py-20 sm:py-28 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção + Filtro Interativo */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">
              {SECTIONS_CONTENT.servicesKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              {SECTIONS_CONTENT.servicesHeading}
            </h2>
            <p className="mt-3 text-base text-[#F8FAFC]/75 leading-relaxed">
              {SECTIONS_CONTENT.servicesSubtitle}
            </p>
          </div>

          {/* Controle Segmentado de Filtro */}
          <div
            role="group"
            aria-label="Filtrar serviços e planos"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1.5 rounded-xl bg-[#141418] border border-white/10 self-start xl:self-end shrink-0"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-[#1E3A8A] text-[#F8FAFC]'
                      : 'text-[#F8FAFC]/70 hover:text-[#F8FAFC] hover:bg-white/5'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* BLOCO 1: CORTES & COMBOS PRINCIPAIS */}
        {showCuts && MAIN_CUT_SERVICES.length > 0 && (
          <div className="mt-12" data-testid="main-cuts-section">
            <div className="mb-6">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC] tracking-wide">
                Cortes & Combos — Serviços Principais
              </h3>
              <p className="mt-1 text-sm text-[#F8FAFC]/65">
                Acabamento (pezinho) e sobrancelha já inclusos sem custo adicional.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MAIN_CUT_SERVICES.map((service) => {
                const isSelected = bookingMode === 'avulso' && selectedServiceId === service.id;

                return (
                  <article
                    key={service.id}
                    data-testid={`service-card-${service.id}`}
                    className={`rounded-xl p-6 sm:p-7 bg-[#141418] border transition-colors duration-150 flex flex-col justify-between gap-6 ${
                      isSelected
                        ? 'border-[#2563EB] ring-1 ring-[#2563EB]/40'
                        : service.featured
                          ? 'border-[#1E3A8A]/80 hover:border-[#2563EB]'
                          : 'border-white/10 hover:border-[#2563EB]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#F8FAFC]/65">
                          <span className="font-display text-sm text-[#93C5FD] tabular-nums">
                            {service.number}.
                          </span>
                          <span className="whitespace-nowrap">{service.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums whitespace-nowrap">
                            <Clock className="w-3.5 h-3.5 text-[#F8FAFC]/50" aria-hidden="true" />
                            {service.duration}
                          </span>
                        </div>

                        <div className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0">
                          <ServiceIcon iconKey={service.iconKey} />
                        </div>
                      </div>

                      <h4 className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#F8FAFC]">
                        {service.name}
                      </h4>

                      <p className="mt-2.5 text-sm text-[#F8FAFC]/75 leading-relaxed">
                        {service.description}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#FCA5A5]">
                        Acabamento e sobrancelha inclusos
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-[#F8FAFC]/55">Valor</span>
                        <span className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] tabular-nums tracking-wide">
                          {service.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectMainCut(service.id)}
                        aria-label={`Selecionar ${service.name} para agendar`}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isSelected
                            ? 'bg-[#1E3A8A] text-[#F8FAFC] border border-[#2563EB]'
                            : 'bg-[#DC2626] hover:bg-[#B91C1C] text-[#F8FAFC]'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        <span>{isSelected ? 'Selecionado' : 'Selecionar'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* BLOCO 2: ADICIONAIS OPCIONAIS */}
        {showAddons && ADDON_SERVICES.length > 0 && (
          <div
            data-testid="addons-section"
            className={`${showCuts && MAIN_CUT_SERVICES.length > 0 ? 'mt-14 pt-12 border-t border-white/10' : 'mt-12'}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC] tracking-wide">
                  Adicionais Opcionais (Barba, Penteado & Pigmentação)
                </h3>
                <p className="mt-1 text-sm text-[#F8FAFC]/65">
                  Marque quantos adicionais quiser para somar ao seu atendimento.
                </p>
              </div>
              {selectedAddonIds.length > 0 && (
                <a
                  href="#agendamento"
                  className="text-sm font-semibold text-[#93C5FD] hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap"
                >
                  {selectedAddonIds.length}{' '}
                  {selectedAddonIds.length === 1 ? 'extra selecionado' : 'extras selecionados'} →
                  Ir para agendamento
                </a>
              )}
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                ADDON_SERVICES.length === 5 ? 'lg:grid-cols-6' : 'lg:grid-cols-3'
              } gap-5`}
            >
              {ADDON_SERVICES.map((addon, index) => {
                const isAdded = bookingMode === 'avulso' && selectedAddonIds.includes(addon.id);
                const desktopSpan =
                  ADDON_SERVICES.length === 5
                    ? index < 3
                      ? 'lg:col-span-2'
                      : 'lg:col-span-3'
                    : '';
                const tabletLastSpan =
                  ADDON_SERVICES.length % 2 === 1 && index === ADDON_SERVICES.length - 1
                    ? ADDON_SERVICES.length === 5
                      ? 'sm:col-span-2 lg:col-span-3'
                      : 'sm:col-span-2 lg:col-span-1'
                    : '';

                return (
                  <article
                    key={addon.id}
                    data-testid={`addon-card-${addon.id}`}
                    className={`${desktopSpan} ${tabletLastSpan} flex flex-col justify-between rounded-xl p-5 sm:p-6 bg-[#141418] border transition-colors duration-150 ${
                      isAdded
                        ? 'border-[#2563EB] ring-1 ring-[#2563EB]/35'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#F8FAFC]/65">
                          <span className="text-[#93C5FD]">{addon.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{addon.duration}</span>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0">
                          <ServiceIcon iconKey={addon.iconKey} />
                        </div>
                      </div>

                      <h4 className="font-display text-xl font-semibold tracking-wide text-[#F8FAFC]">
                        {addon.name}
                      </h4>
                      <p className="mt-2 text-sm text-[#F8FAFC]/70 leading-relaxed">
                        {addon.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <span className="font-display text-xl font-semibold text-[#F8FAFC] tabular-nums">
                        {addon.price}
                      </span>

                      <button
                        type="button"
                        aria-pressed={isAdded}
                        aria-label={`${isAdded ? 'Remover' : 'Adicionar'} ${addon.name}`}
                        onClick={() => onToggleAddon(addon.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isAdded
                            ? 'bg-[#1E3A8A] text-[#F8FAFC] border border-[#2563EB]'
                            : 'bg-[#0A0A0C] text-[#F8FAFC]/90 border border-white/15 hover:border-[#2563EB] hover:text-[#F8FAFC]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Adicionar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* BLOCO 3: ALISAMENTO E BOTOX */}
        {showSmoothingBotox && SMOOTHING_BOTOX_SERVICES.length > 0 && (
          <div
            data-testid="smoothing-botox-section"
            className={`${
              (showCuts && MAIN_CUT_SERVICES.length > 0) || (showAddons && ADDON_SERVICES.length > 0)
                ? 'mt-14 pt-12 border-t border-white/10'
                : 'mt-12'
            }`}
          >
            <div className="mb-6">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC] tracking-wide">
                Alisamento e Botox Capilar
              </h3>
              <p className="mt-1 text-sm text-[#F8FAFC]/65">
                Tratamentos para alinhamento, controle de volume e brilho dos fios.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SMOOTHING_BOTOX_SERVICES.map((item) => {
                const isAdded = bookingMode === 'avulso' && selectedAddonIds.includes(item.id);

                return (
                  <article
                    key={item.id}
                    data-testid={`treatment-card-${item.id}`}
                    className={`flex flex-col justify-between rounded-xl p-6 sm:p-7 bg-[#141418] border transition-colors duration-150 ${
                      isAdded
                        ? 'border-[#2563EB] ring-1 ring-[#2563EB]/35'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#F8FAFC]/65">
                          <span className="font-display text-sm text-[#93C5FD] tabular-nums">
                            {item.number}.
                          </span>
                          <span>{item.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.duration}</span>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0">
                          <ServiceIcon iconKey={item.iconKey} />
                        </div>
                      </div>

                      <h4 className="font-display text-2xl font-semibold tracking-wide text-[#F8FAFC]">
                        {item.name}
                      </h4>
                      <p className="mt-2.5 text-sm text-[#F8FAFC]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-[#F8FAFC]/55">Valor</span>
                        <span className="font-display text-2xl font-semibold text-[#F8FAFC] tabular-nums">
                          {item.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-pressed={isAdded}
                        aria-label={`${isAdded ? 'Remover' : 'Adicionar'} ${item.name}`}
                        onClick={() => onToggleAddon(item.id)}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isAdded
                            ? 'bg-[#1E3A8A] text-[#F8FAFC] border border-[#2563EB]'
                            : 'bg-[#0A0A0C] text-[#F8FAFC] border border-white/15 hover:border-[#2563EB]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Adicionar ao Corte</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* BLOCO 4: PLANOS MENSAIS */}
        {showPlans && MONTHLY_PLANS.length > 0 && (
          <div
            data-testid="monthly-plans-section"
            className={`${
              (showCuts && MAIN_CUT_SERVICES.length > 0) ||
              (showAddons && ADDON_SERVICES.length > 0) ||
              (showSmoothingBotox && SMOOTHING_BOTOX_SERVICES.length > 0)
                ? 'mt-14 pt-12 border-t border-white/10'
                : 'mt-12'
            }`}
          >
            <div className="mb-6">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC] tracking-wide">
                Planos Mensais — Corte Sem Limite
              </h3>
              <p className="mt-1 text-sm text-[#F8FAFC]/65">
                Assine o plano mensal e corte quantas vezes quiser durante o mês com valor fixo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MONTHLY_PLANS.map((plan) => {
                const isSelectedPlan = bookingMode === 'plano' && selectedPlanId === plan.id;

                return (
                  <article
                    key={plan.id}
                    data-testid={`plan-card-${plan.id}`}
                    className={`flex flex-col justify-between rounded-xl p-6 sm:p-8 bg-[#141418] border transition-colors duration-150 ${
                      isSelectedPlan
                        ? 'border-[#2563EB] ring-1 ring-[#2563EB]/40'
                        : plan.featured
                          ? 'border-[#DC2626]/70 hover:border-[#DC2626]'
                          : 'border-white/10 hover:border-[#2563EB]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#F8FAFC]/65">
                          <span className="font-display text-sm text-[#93C5FD] tabular-nums">
                            {plan.number}.
                          </span>
                          <span>{plan.badgeLabel}</span>
                          {plan.featured && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#FCA5A5] font-semibold">Mais completo</span>
                            </>
                          )}
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-white/10 flex items-center justify-center shrink-0">
                          <Crown
                            className={`w-5 h-5 ${plan.featured ? 'text-[#FCA5A5]' : 'text-[#93C5FD]'}`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
                        {plan.name}
                      </h4>
                      <p className="mt-2 text-sm text-[#F8FAFC]/75 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#F8FAFC]/85">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-[#F8FAFC]/55">Assinatura mensal</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-3xl font-bold text-[#F8FAFC] tabular-nums">
                            {plan.price}
                          </span>
                          <span className="text-sm text-[#F8FAFC]/65">{plan.billingCycle}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectPlan(plan.id)}
                        aria-label={`Assinar ${plan.name}`}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isSelectedPlan
                            ? 'bg-[#1E3A8A] text-[#F8FAFC] border border-[#2563EB]'
                            : plan.featured
                              ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-[#F8FAFC]'
                              : 'bg-[#0A0A0C] text-[#F8FAFC] border border-white/15 hover:border-[#2563EB]'
                        }`}
                      >
                        {isSelectedPlan && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        <span>{isSelectedPlan ? 'Plano Selecionado' : 'Assinar Plano'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
