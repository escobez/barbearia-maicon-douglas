import { type FormEvent, type RefObject, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Plus,
} from 'lucide-react';
import {
  ADDON_SERVICES,
  BARBERSHOP_CONFIG,
  BOOKING_PERIODS,
  MAIN_CUT_SERVICES,
  MONTHLY_PLANS,
  OPTIONAL_EXTRAS,
  SECTIONS_CONTENT,
  SMOOTHING_BOTOX_SERVICES,
} from '../data/barbershopConfig';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateBookingTotalCents,
  formatCurrencyBrl,
  getLocalIsoDate,
  validateBookingInput,
  type BookingFormInput,
  type BookingMode,
} from '../utils/booking';

interface BookingSectionProps {
  bookingMode: BookingMode;
  selectedServiceId: string;
  selectedAddonIds: string[];
  selectedPlanId: string;
  onBookingModeChange: (mode: BookingMode) => void;
  onServiceChange: (serviceId: string) => void;
  onToggleAddon: (addonId: string) => void;
  onPlanChange: (planId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface GeneratedBookingResult {
  url: string;
  message: string;
}

export function BookingSection({
  bookingMode,
  selectedServiceId,
  selectedAddonIds,
  selectedPlanId,
  onBookingModeChange,
  onServiceChange,
  onToggleAddon,
  onPlanChange,
  nameInputRef,
}: BookingSectionProps) {
  const todayIso = useMemo(() => getLocalIsoDate(), []);

  const [clientName, setClientName] = useState('');
  const [date, setDate] = useState(todayIso);
  const [period, setPeriod] = useState<string>(
    BOOKING_PERIODS[1]?.id ?? BOOKING_PERIODS[0]?.id ?? '',
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormInput, string>>>({});
  const [generatedResult, setGeneratedResult] = useState<GeneratedBookingResult | null>(null);
  const [copied, setCopied] = useState(false);
  const confirmationRef = useRef<HTMLDivElement | null>(null);

  const selectedCut =
    MAIN_CUT_SERVICES.find((service) => service.id === selectedServiceId) ?? MAIN_CUT_SERVICES[0];
  const selectedExtras = OPTIONAL_EXTRAS.filter((extra) => selectedAddonIds.includes(extra.id));
  const selectedPlan = MONTHLY_PLANS.find((plan) => plan.id === selectedPlanId) ?? MONTHLY_PLANS[0];

  const totalCents = calculateBookingTotalCents(
    {
      bookingMode,
      serviceId: selectedServiceId,
      addonIds: selectedAddonIds,
      planId: selectedPlanId,
    },
    MAIN_CUT_SERVICES,
    OPTIONAL_EXTRAS,
    MONTHLY_PLANS,
  );
  const totalFormatted = formatCurrencyBrl(totalCents);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: BookingFormInput = {
      bookingMode,
      clientName,
      serviceId: selectedServiceId,
      addonIds: selectedAddonIds,
      planId: selectedPlanId,
      date,
      period,
      notes,
    };

    const validation = validateBookingInput(payload, MAIN_CUT_SERVICES, MONTHLY_PLANS);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setGeneratedResult(null);
      return;
    }

    setErrors({});
    setCopied(false);

    const message = buildWhatsAppMessage(
      payload,
      MAIN_CUT_SERVICES,
      OPTIONAL_EXTRAS,
      MONTHLY_PLANS,
    );
    const url = buildWhatsAppUrl(
      payload,
      BARBERSHOP_CONFIG.whatsappNumber,
      MAIN_CUT_SERVICES,
      OPTIONAL_EXTRAS,
      MONTHLY_PLANS,
    );

    setGeneratedResult({ url, message });
    window.requestAnimationFrame(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopyMessage = async () => {
    if (!generatedResult) return;
    try {
      await navigator.clipboard.writeText(generatedResult.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="agendamento" className="scroll-mt-20 py-20 sm:py-28 bg-[#141418]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Coluna Esquerda: Contexto, Resumo do Pedido/Plano e Passos */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">
              {SECTIONS_CONTENT.bookingKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              {SECTIONS_CONTENT.bookingHeading}
            </h2>
            <p className="mt-4 text-base text-[#F8FAFC]/75 leading-relaxed">
              {SECTIONS_CONTENT.bookingSubtitle} ({BARBERSHOP_CONFIG.whatsappDisplay})
            </p>

            {/* Resumo sincronizado em tempo real */}
            <div
              data-testid="booking-selected-summary"
              className="mt-8 rounded-xl bg-[#0A0A0C] border border-[#1E3A8A]/70 p-6 space-y-4"
            >
              {bookingMode === 'avulso' ? (
                <>
                  <div>
                    <p className="text-xs font-medium text-[#93C5FD] mb-1">Serviço principal</p>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                        {selectedCut ? selectedCut.name : 'Nenhum corte selecionado'}
                      </h3>
                      <span className="font-display text-xl font-semibold text-[#F8FAFC] tabular-nums shrink-0">
                        {selectedCut ? selectedCut.price : 'R$ 0,00'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#FCA5A5]">
                      Acabamento (pezinho) e sobrancelha inclusos
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs font-medium text-[#93C5FD] mb-2">
                      Adicionais & Tratamentos
                    </p>
                    {selectedExtras.length === 0 ? (
                      <p className="text-sm text-[#F8FAFC]/55">
                        Nenhum extra selecionado (opcional).
                      </p>
                    ) : (
                      <ul className="space-y-1.5 text-sm text-[#F8FAFC]/85">
                        {selectedExtras.map((extra) => (
                          <li key={extra.id} className="flex items-center justify-between gap-3">
                            <span>+ {extra.name}</span>
                            <span className="text-xs text-[#F8FAFC]/75 tabular-nums">
                              {extra.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              ) : (
                <div>
                  <p className="text-xs font-medium text-[#93C5FD] mb-1">Plano mensal selecionado</p>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                      {selectedPlan ? selectedPlan.name : 'Nenhum plano disponível'}
                    </h3>
                    <span className="font-display text-xl font-semibold text-[#F8FAFC] tabular-nums shrink-0">
                      {selectedPlan ? selectedPlan.price : 'R$ 0,00'}
                      <span className="text-xs font-sans text-[#F8FAFC]/65">
                        {selectedPlan ? selectedPlan.billingCycle : '/mês'}
                      </span>
                    </span>
                  </div>
                  {selectedPlan && (
                    <p className="mt-2 text-sm text-[#F8FAFC]/70">{selectedPlan.description}</p>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-white/15 flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#F8FAFC]/75">
                  {bookingMode === 'plano' ? 'Valor mensal' : 'Total estimado'}
                </span>
                <span
                  data-testid="booking-total-value"
                  className="font-display text-2xl font-bold text-[#F8FAFC] tabular-nums"
                >
                  {totalFormatted}
                  {bookingMode === 'plano' ? '/mês' : ''}
                </span>
              </div>
            </div>

            {/* Fluxo em 3 passos limpos */}
            <ol className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm text-[#F8FAFC]/75">
              <li className="flex items-start gap-3">
                <span className="font-display text-base font-semibold text-[#2563EB] tabular-nums">
                  01.
                </span>
                <span>Escolha corte avulso (com extras opcionais) ou um plano mensal.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display text-base font-semibold text-[#2563EB] tabular-nums">
                  02.
                </span>
                <span>Informe seu nome, data e período preferido entre 09h e 20h.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display text-base font-semibold text-[#2563EB] tabular-nums">
                  03.
                </span>
                <span>Clique em “Confirmar no WhatsApp” e envie a mensagem pronta.</span>
              </li>
            </ol>
          </div>

          {/* Coluna Direita: Formulário Interativo */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#0A0A0C] border border-white/10 p-6 sm:p-8">
              {/* Alternador de Modalidade: Avulso vs Plano Mensal */}
              <div
                role="group"
                aria-label="Tipo de atendimento"
                className="grid grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-[#141418] border border-white/10 mb-6"
              >
                <button
                  type="button"
                  aria-pressed={bookingMode === 'avulso'}
                  onClick={() => {
                    onBookingModeChange('avulso');
                    setGeneratedResult(null);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    bookingMode === 'avulso'
                      ? 'bg-[#1E3A8A] text-[#F8FAFC]'
                      : 'text-[#F8FAFC]/70 hover:text-[#F8FAFC]'
                  }`}
                >
                  Corte & Adicionais
                </button>
                <button
                  type="button"
                  aria-pressed={bookingMode === 'plano'}
                  onClick={() => {
                    onBookingModeChange('plano');
                    setGeneratedResult(null);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    bookingMode === 'plano'
                      ? 'bg-[#1E3A8A] text-[#F8FAFC]'
                      : 'text-[#F8FAFC]/70 hover:text-[#F8FAFC]'
                  }`}
                >
                  Planos Mensais
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Nome do Cliente */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-medium text-[#F8FAFC] mb-2"
                  >
                    Seu nome <span className="text-[#DC2626]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="booking-name"
                    name="clientName"
                    type="text"
                    autoComplete="name"
                    value={clientName}
                    onChange={(event) => {
                      setClientName(event.target.value);
                      if (errors.clientName) {
                        setErrors((prev) => ({ ...prev, clientName: undefined }));
                      }
                    }}
                    placeholder="Ex: Carlos Eduardo"
                    aria-invalid={Boolean(errors.clientName)}
                    aria-describedby={errors.clientName ? 'booking-name-error' : undefined}
                    className={`w-full px-4 py-3 rounded-lg bg-[#141418] text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                      errors.clientName ? 'border-[#DC2626]' : 'border-white/15 hover:border-white/25'
                    }`}
                  />
                  {errors.clientName && (
                    <p
                      id="booking-name-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm text-[#FCA5A5]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errors.clientName}</span>
                    </p>
                  )}
                </div>

                {/* Serviço Principal ou Plano + Data */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {bookingMode === 'avulso' ? (
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-medium text-[#F8FAFC] mb-2"
                      >
                        Corte principal{' '}
                        <span className="text-[#DC2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <select
                        id="booking-service"
                        name="serviceId"
                        value={selectedServiceId}
                        onChange={(event) => {
                          onServiceChange(event.target.value);
                          setGeneratedResult(null);
                        }}
                        className="w-full px-4 py-3 rounded-lg bg-[#141418] text-[#F8FAFC] border border-white/15 hover:border-white/25 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      >
                        {MAIN_CUT_SERVICES.map((service) => (
                          <option key={service.id} value={service.id} className="bg-[#141418]">
                            {service.name} — {service.price}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="booking-plan"
                        className="block text-sm font-medium text-[#F8FAFC] mb-2"
                      >
                        Plano mensal{' '}
                        <span className="text-[#DC2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <select
                        id="booking-plan"
                        name="planId"
                        value={selectedPlanId}
                        onChange={(event) => {
                          onPlanChange(event.target.value);
                          setGeneratedResult(null);
                        }}
                        className="w-full px-4 py-3 rounded-lg bg-[#141418] text-[#F8FAFC] border border-white/15 hover:border-white/25 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      >
                        {MONTHLY_PLANS.map((plan) => (
                          <option key={plan.id} value={plan.id} className="bg-[#141418]">
                            {plan.name} — {plan.price}
                            {plan.billingCycle}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium text-[#F8FAFC] mb-2"
                    >
                      {bookingMode === 'plano' ? 'Data do 1º atendimento' : 'Data preferida'}{' '}
                      <span className="text-[#DC2626]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={todayIso}
                      value={date}
                      onChange={(event) => {
                        setDate(event.target.value);
                        if (errors.date) {
                          setErrors((prev) => ({ ...prev, date: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'booking-date-error' : undefined}
                      className={`w-full px-4 py-3 rounded-lg bg-[#141418] text-[#F8FAFC] border tabular-nums transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                        errors.date ? 'border-[#DC2626]' : 'border-white/15 hover:border-white/25'
                      }`}
                    />
                    {errors.date && (
                      <p
                        id="booking-date-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-sm text-[#FCA5A5]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Adicionais + Alisamento e Botox (visível no modo avulso) */}
                {bookingMode === 'avulso' && (
                  <>
                    <fieldset>
                      <legend className="block text-sm font-medium text-[#F8FAFC] mb-2">
                        Adicionais de Barba, Penteado & Pigmentação{' '}
                        <span className="text-[#F8FAFC]/50 font-normal">(opcional)</span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {ADDON_SERVICES.map((addon) => {
                          const isChecked = selectedAddonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              aria-pressed={isChecked}
                              onClick={() => {
                                onToggleAddon(addon.id);
                                setGeneratedResult(null);
                              }}
                              className={`px-3.5 py-3 rounded-lg border text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                                isChecked
                                  ? 'bg-[#1E3A8A]/45 border-[#2563EB] text-[#F8FAFC]'
                                  : 'bg-[#141418] border-white/15 text-[#F8FAFC]/80 hover:border-white/30 hover:text-[#F8FAFC]'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="block text-sm font-semibold truncate">
                                  {addon.name}
                                </span>
                                <span className="block text-xs text-[#F8FAFC]/65 tabular-nums mt-0.5">
                                  {addon.price} · {addon.duration}
                                </span>
                              </div>
                              <span
                                className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border ${
                                  isChecked
                                    ? 'bg-[#2563EB] border-[#2563EB] text-[#F8FAFC]'
                                    : 'bg-[#0A0A0C] border-white/20 text-[#F8FAFC]/60'
                                }`}
                              >
                                {isChecked ? (
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="block text-sm font-medium text-[#F8FAFC] mb-2">
                        Alisamento e Botox{' '}
                        <span className="text-[#F8FAFC]/50 font-normal">(opcional)</span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {SMOOTHING_BOTOX_SERVICES.map((item) => {
                          const isChecked = selectedAddonIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              aria-pressed={isChecked}
                              onClick={() => {
                                onToggleAddon(item.id);
                                setGeneratedResult(null);
                              }}
                              className={`px-3.5 py-3 rounded-lg border text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                                isChecked
                                  ? 'bg-[#1E3A8A]/45 border-[#2563EB] text-[#F8FAFC]'
                                  : 'bg-[#141418] border-white/15 text-[#F8FAFC]/80 hover:border-white/30 hover:text-[#F8FAFC]'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="block text-sm font-semibold truncate">
                                  {item.name}
                                </span>
                                <span className="block text-xs text-[#F8FAFC]/65 tabular-nums mt-0.5">
                                  {item.price} · {item.duration}
                                </span>
                              </div>
                              <span
                                className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border ${
                                  isChecked
                                    ? 'bg-[#2563EB] border-[#2563EB] text-[#F8FAFC]'
                                    : 'bg-[#0A0A0C] border-white/20 text-[#F8FAFC]/60'
                                }`}
                              >
                                {isChecked ? (
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </>
                )}

                {/* Período preferido */}
                <fieldset>
                  <legend className="block text-sm font-medium text-[#F8FAFC] mb-2">
                    Período preferido <span className="text-[#DC2626]" aria-hidden="true">*</span>
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {BOOKING_PERIODS.map((item) => {
                      const isSelected = period === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setPeriod(item.id);
                            setGeneratedResult(null);
                          }}
                          className={`px-4 py-3 rounded-lg border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                            isSelected
                              ? 'bg-[#1E3A8A] border-[#2563EB] text-[#F8FAFC]'
                              : 'bg-[#141418] border-white/15 text-[#F8FAFC]/80 hover:border-white/30 hover:text-[#F8FAFC]'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{item.label}</span>
                          <span className="block text-xs text-[#F8FAFC]/70 tabular-nums mt-0.5">
                            {item.range}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Observações opcionais */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-[#F8FAFC] mb-2"
                  >
                    Observações <span className="text-[#F8FAFC]/50 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="booking-notes"
                    name="notes"
                    type="text"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Ex: Degradê na zero, risco lateral, horário após 16h"
                    className="w-full px-4 py-3 rounded-lg bg-[#141418] text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 border border-white/15 hover:border-white/25 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                {/* Botão Primário Vermelho */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] text-[#F8FAFC] text-base font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FAFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Confirmar no WhatsApp</span>
                </button>
              </form>

              {/* Painel de Confirmação e Link Dinâmico do WhatsApp */}
              {generatedResult && (
                <div
                  ref={confirmationRef}
                  role="status"
                  aria-live="polite"
                  data-testid="whatsapp-confirmation-panel"
                  className="mt-6 pt-6 border-t border-white/15 space-y-3.5"
                >
                  <div className="flex items-center gap-2 text-[#93C5FD]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC] tracking-wide">
                      Mensagem Pronta para Envio
                    </h3>
                  </div>

                  <div className="rounded-lg bg-[#141418] border border-white/10 p-4 text-sm text-[#F8FAFC]/85 whitespace-pre-line leading-relaxed">
                    {generatedResult.message}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={generatedResult.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-generated-link"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-[#F8FAFC] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FAFC]"
                    >
                      <span>Abrir no WhatsApp</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#2563EB] bg-[#1E3A8A]/25 hover:bg-[#1E3A8A]/45 text-[#F8FAFC] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                          <span>Mensagem Copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                          <span>Copiar Mensagem</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-[#F8FAFC]/50 break-all">
                    Link gerado: {generatedResult.url}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
