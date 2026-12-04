import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateBookingTotalCents,
  formatBrazilianDate,
  formatCurrencyBrl,
  getLocalIsoDate,
  getVisibleServiceGroups,
  toggleAddonSelection,
  validateBookingInput,
} from './booking';

test('getVisibleServiceGroups toggles Corte, Adicionais, Alisamento & Botox, and Planos Mensais', () => {
  assert.deepEqual(getVisibleServiceGroups('todos'), {
    showCuts: true,
    showAddons: true,
    showSmoothingBotox: true,
    showPlans: true,
  });
  assert.deepEqual(getVisibleServiceGroups('alisamento-botox'), {
    showCuts: false,
    showAddons: false,
    showSmoothingBotox: true,
    showPlans: false,
  });
  assert.deepEqual(getVisibleServiceGroups('planos'), {
    showCuts: false,
    showAddons: false,
    showSmoothingBotox: false,
    showPlans: true,
  });
});

test('toggleAddonSelection adds and removes IDs without duplicates', () => {
  const step1 = toggleAddonSelection([], 'botox-capilar');
  assert.deepEqual(step1, ['botox-capilar']);
  const step2 = toggleAddonSelection(step1, 'pigmentacao');
  assert.deepEqual(step2, ['botox-capilar', 'pigmentacao']);
  const step3 = toggleAddonSelection(step2, 'botox-capilar');
  assert.deepEqual(step3, ['pigmentacao']);
});

test('formatCurrencyBrl and calculateBookingTotalCents compute exact prices', () => {
  assert.equal(formatCurrencyBrl(4000), 'R$ 40,00');
  assert.equal(formatCurrencyBrl(6500), 'R$ 65,00');
  assert.equal(formatCurrencyBrl(12900), 'R$ 129,00');

  // Corte Masculino (40) + Barboterapia (15) + Pigmentação (5) + Botox (20) = R$ 80,00
  const avulsoTotal = calculateBookingTotalCents({
    bookingMode: 'avulso',
    serviceId: 'corte-masculino',
    addonIds: ['barboterapia', 'pigmentacao', 'botox-capilar'],
  });
  assert.equal(avulsoTotal, 8000);
  assert.equal(formatCurrencyBrl(avulsoTotal), 'R$ 80,00');

  // Corte Masculino (40) + Penteado opcional (35) = R$ 75,00
  const corteComPenteadoOpcional = calculateBookingTotalCents({
    bookingMode: 'avulso',
    serviceId: 'corte-masculino',
    addonIds: ['penteado'],
  });
  assert.equal(corteComPenteadoOpcional, 7500);

  // Corte + Barba combo (65)
  const corteBarbaTotal = calculateBookingTotalCents({
    bookingMode: 'avulso',
    serviceId: 'corte-barba',
    addonIds: [],
  });
  assert.equal(corteBarbaTotal, 6500);

  // Plano Premium = R$ 129,00
  const premiumTotal = calculateBookingTotalCents({
    bookingMode: 'plano',
    serviceId: 'corte-masculino',
    planId: 'plano-premium',
  });
  assert.equal(premiumTotal, 12900);
});

test('formatBrazilianDate and getLocalIsoDate format dates consistently', () => {
  assert.equal(formatBrazilianDate('2026-12-05'), '05/12/2026');
  assert.equal(getLocalIsoDate(new Date(2026, 11, 3)), '2026-12-03');
});

test('validateBookingInput checks required fields for both avulso and plano modes', () => {
  const invalid = validateBookingInput({
    bookingMode: 'avulso',
    clientName: ' ',
    serviceId: '',
    date: '',
    period: '',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.clientName);
  assert.ok(invalid.errors.serviceId);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.period);

  const validPlan = validateBookingInput({
    bookingMode: 'plano',
    clientName: 'Marcos Vinícius',
    serviceId: 'corte-masculino',
    planId: 'plano-basico',
    date: '2026-12-05',
    period: 'Tarde (13h – 18h)',
  });
  assert.equal(validPlan.isValid, true);
});

test('buildWhatsAppMessage and buildWhatsAppUrl generate Maicon Douglas messages for avulso and plano', () => {
  const avulsoInput = {
    bookingMode: 'avulso' as const,
    clientName: 'Lucas Andrade',
    serviceId: 'corte-freestyle',
    addonIds: ['penteado', 'alisamento'],
    date: '2026-12-10',
    period: 'Manhã (09h – 12h)',
  };

  const avulsoMsg = buildWhatsAppMessage(avulsoInput);
  assert.match(avulsoMsg, /Olá, Maicon Douglas!/);
  assert.match(avulsoMsg, /Barbearia Maicon Douglas/);
  assert.match(avulsoMsg, /Corte \+ Freestyle \(R\$ 50,00 — acabamento e sobrancelha inclusos\)/);
  assert.match(avulsoMsg, /Penteado \(Opcional\) \(R\$ 35,00\), Alisamento \(R\$ 15,00\)/);
  assert.match(avulsoMsg, /Valor total estimado: R\$ 100,00/);

  const avulsoUrl = buildWhatsAppUrl(avulsoInput);
  assert.ok(avulsoUrl.startsWith('https://wa.me/5511964365216?text='));

  const planMsg = buildWhatsAppMessage({
    bookingMode: 'plano',
    clientName: 'Pedro Henrique',
    serviceId: 'corte-masculino',
    planId: 'plano-premium',
    date: '2026-12-11',
    period: 'Noite (18h – 20h)',
  });
  assert.match(planMsg, /Plano Premium Mensal \(R\$ 129,00\/mês\)/);
  assert.match(planMsg, /Pedro Henrique/);
});

test('barbershopConfig adapter loads JSON data and resolves relative asset paths for GitHub Pages', async () => {
  const {
    BARBERSHOP_CONFIG,
    GALLERY_PHOTOS,
    MAIN_CUT_SERVICES,
    MONTHLY_PLANS,
    formatPriceFromReais,
    resolveAssetUrl,
  } = await import('../data/barbershopConfig');

  assert.equal(MAIN_CUT_SERVICES.length, 4);
  assert.equal(MONTHLY_PLANS.length, 2);
  assert.equal(GALLERY_PHOTOS.length, 12);

  assert.deepEqual(formatPriceFromReais(40), { priceCents: 4000, price: 'R$ 40,00' });
  assert.deepEqual(formatPriceFromReais(129.5), { priceCents: 12950, price: 'R$ 129,50' });

  assert.equal(resolveAssetUrl('/assets/uploads/corte.jpg'), './assets/uploads/corte.jpg');
  assert.equal(resolveAssetUrl('https://exemplo.com/foto.jpg'), 'https://exemplo.com/foto.jpg');
  assert.ok(BARBERSHOP_CONFIG.heroImage.endsWith('assets/aistudio/hero_barbershop_interior.jpg'));
  assert.ok(GALLERY_PHOTOS.every((photo) => photo.imageUrl.includes('assets/aistudio/')));
});

