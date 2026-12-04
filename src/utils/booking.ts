import {
  BARBERSHOP_CONFIG,
  MAIN_CUT_SERVICES,
  MONTHLY_PLANS,
  OPTIONAL_EXTRAS,
  type BarbershopService,
  type MonthlyPlan,
  type ServiceSectionFilter,
} from '../data/barbershopConfig';

export type BookingMode = 'avulso' | 'plano';

export interface BookingFormInput {
  bookingMode: BookingMode;
  clientName: string;
  serviceId: string;
  addonIds?: string[];
  planId?: string;
  date: string;
  period: string;
  notes?: string;
}

export interface BookingValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof BookingFormInput, string>>;
}

/**
 * Returns which service category blocks are visible for a given filter tab.
 */
export function getVisibleServiceGroups(filter: ServiceSectionFilter): {
  showCuts: boolean;
  showAddons: boolean;
  showSmoothingBotox: boolean;
  showPlans: boolean;
} {
  return {
    showCuts: filter === 'todos' || filter === 'cortes',
    showAddons: filter === 'todos' || filter === 'adicionais',
    showSmoothingBotox: filter === 'todos' || filter === 'alisamento-botox',
    showPlans: filter === 'todos' || filter === 'planos',
  };
}

/**
 * Toggles an optional add-on or treatment ID without duplicates.
 */
export function toggleAddonSelection(currentIds: string[], addonId: string): string[] {
  if (currentIds.includes(addonId)) {
    return currentIds.filter((id) => id !== addonId);
  }
  return [...currentIds, addonId];
}

/**
 * Formats integer cents into Brazilian Real currency (e.g. 4500 -> "R$ 45,00").
 */
export function formatCurrencyBrl(cents: number): string {
  const safeCents = Math.max(0, Math.round(cents));
  const reais = Math.floor(safeCents / 100);
  const remainder = String(safeCents % 100).padStart(2, '0');
  return `R$ ${reais},${remainder}`;
}

/**
 * Computes total price in cents for either single-visit booking or monthly plan.
 */
export function calculateBookingTotalCents(
  input: Pick<BookingFormInput, 'bookingMode' | 'serviceId' | 'addonIds' | 'planId'>,
  cutServices: BarbershopService[] = MAIN_CUT_SERVICES,
  extraServices: BarbershopService[] = OPTIONAL_EXTRAS,
  plans: MonthlyPlan[] = MONTHLY_PLANS,
): number {
  if (input.bookingMode === 'plano') {
    const plan = plans.find((item) => item.id === input.planId);
    return plan ? plan.priceCents : 0;
  }

  const cut = cutServices.find((item) => item.id === input.serviceId);
  const cutTotal = cut ? cut.priceCents : 0;

  const uniqueAddonIds = Array.from(new Set(input.addonIds ?? []));
  const extrasTotal = uniqueAddonIds.reduce((sum, id) => {
    const extra = extraServices.find((item) => item.id === id);
    return sum + (extra ? extra.priceCents : 0);
  }, 0);

  return cutTotal + extrasTotal;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) to Brazilian standard (DD/MM/AAAA).
 */
export function formatBrazilianDate(isoDate: string): string {
  const trimmed = isoDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return trimmed;
  }
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

/**
 * Returns today's date in YYYY-MM-DD format for the date input default/min.
 */
export function getLocalIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates required booking fields before generating the WhatsApp message.
 */
export function validateBookingInput(
  input: BookingFormInput,
  cutServices: BarbershopService[] = MAIN_CUT_SERVICES,
  plans: MonthlyPlan[] = MONTHLY_PLANS,
): BookingValidationResult {
  const errors: Partial<Record<keyof BookingFormInput, string>> = {};

  const trimmedName = input.clientName.trim();
  if (!trimmedName) {
    errors.clientName = 'Informe seu nome para identificar o agendamento.';
  } else if (trimmedName.length < 2) {
    errors.clientName = 'Digite pelo menos 2 caracteres no campo de nome.';
  }

  if (input.bookingMode === 'plano') {
    const matchedPlan = plans.find((item) => item.id === input.planId);
    if (!matchedPlan) {
      errors.planId = 'Selecione um plano mensal válido.';
    }
  } else {
    const matchedCut = cutServices.find((item) => item.id === input.serviceId);
    if (!matchedCut) {
      errors.serviceId = 'Selecione o corte principal.';
    }
  }

  if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date.trim())) {
    errors.date = 'Escolha uma data válida para o atendimento.';
  }

  if (!input.period || !input.period.trim()) {
    errors.period = 'Selecione o período de preferência (Manhã, Tarde ou Noite).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds the formatted Portuguese WhatsApp booking message for Maicon Douglas.
 */
export function buildWhatsAppMessage(
  input: BookingFormInput,
  cutServices: BarbershopService[] = MAIN_CUT_SERVICES,
  extraServices: BarbershopService[] = OPTIONAL_EXTRAS,
  plans: MonthlyPlan[] = MONTHLY_PLANS,
): string {
  const formattedDate = formatBrazilianDate(input.date);
  const trimmedName = input.clientName.trim();
  const trimmedNotes = input.notes?.trim();

  if (input.bookingMode === 'plano') {
    const plan = plans.find((item) => item.id === input.planId) ?? plans[0];
    const planLabel = plan
      ? `${plan.name} (${plan.price}${plan.billingCycle})`
      : 'Plano Mensal';
    const lines = [
      `Olá, ${BARBERSHOP_CONFIG.barberName}! Gostaria de assinar um plano mensal e agendar meu atendimento na ${BARBERSHOP_CONFIG.fullName}.`,
      '',
      `• Cliente: ${trimmedName}`,
      `• Plano escolhido: ${planLabel}`,
      `• Data do 1º atendimento: ${formattedDate}`,
      `• Período: ${input.period.trim()}`,
    ];

    if (trimmedNotes) {
      lines.push(`• Observação: ${trimmedNotes}`);
    }

    lines.push('', 'Aguardo a confirmação para iniciar o plano. Obrigado!');
    return lines.join('\n');
  }

  const cut = cutServices.find((item) => item.id === input.serviceId) ?? cutServices[0];
  const cutLabel = cut
    ? `${cut.name} (${cut.price} — acabamento e sobrancelha inclusos)`
    : 'Corte Masculino';
  const uniqueAddonIds = Array.from(new Set(input.addonIds ?? []));
  const selectedExtras = uniqueAddonIds
    .map((id) => extraServices.find((extra) => extra.id === id))
    .filter((extra): extra is BarbershopService => Boolean(extra));

  const totalCents = calculateBookingTotalCents(input, cutServices, extraServices, plans);
  const totalFormatted = formatCurrencyBrl(totalCents);

  const lines = [
    `Olá, ${BARBERSHOP_CONFIG.barberName}! Gostaria de agendar um horário na ${BARBERSHOP_CONFIG.fullName}.`,
    '',
    `• Cliente: ${trimmedName}`,
    `• Serviço principal: ${cutLabel}`,
  ];

  if (selectedExtras.length > 0) {
    const formattedExtras = selectedExtras
      .map((extra) => `${extra.name} (${extra.price})`)
      .join(', ');
    lines.push(`• Adicionais / Tratamentos: ${formattedExtras}`);
  }

  lines.push(
    `• Valor total estimado: ${totalFormatted}`,
    `• Data preferida: ${formattedDate}`,
    `• Período: ${input.period.trim()}`,
  );

  if (trimmedNotes) {
    lines.push(`• Observação: ${trimmedNotes}`);
  }

  lines.push('', 'Aguardo a confirmação do horário disponível. Obrigado!');

  return lines.join('\n');
}

/**
 * Generates the complete WhatsApp click-to-chat URL with encoded booking message.
 */
export function buildWhatsAppUrl(
  input: BookingFormInput,
  whatsappNumber: string = BARBERSHOP_CONFIG.whatsappNumber,
  cutServices: BarbershopService[] = MAIN_CUT_SERVICES,
  extraServices: BarbershopService[] = OPTIONAL_EXTRAS,
  plans: MonthlyPlan[] = MONTHLY_PLANS,
): string {
  const message = buildWhatsAppMessage(input, cutServices, extraServices, plans);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
}
