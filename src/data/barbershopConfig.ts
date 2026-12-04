import siteContentJson from './siteContent.json';
import servicesJson from './services.json';
import galleryJson from './gallery.json';

/**
 * ============================================================================
 * ADAPTADOR CENTRAL DE DADOS (LENDO OS ARQUIVOS JSON EDITÁVEIS PELO DECAP CMS)
 * ============================================================================
 */

export type ServiceSectionFilter =
  | 'todos'
  | 'cortes'
  | 'adicionais'
  | 'alisamento-botox'
  | 'planos';

export type ServiceIconKey = 'scissors' | 'flame' | 'sparkles' | 'droplets' | 'user' | 'wind';

export interface BarbershopService {
  id: string;
  number: string;
  name: string;
  kind: 'corte' | 'adicional' | 'tratamento';
  categoryLabel: string;
  duration: string;
  priceCents: number;
  price: string;
  description: string;
  includedNote?: string;
  featured?: boolean;
  iconKey: ServiceIconKey;
}

export interface MonthlyPlan {
  id: string;
  number: string;
  name: string;
  badgeLabel: string;
  priceCents: number;
  price: string;
  billingCycle: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  targetServiceId?: string;
  targetAddonId?: string;
  description: string;
  imageUrl: string;
  alt: string;
  imagePositionClass?: string;
}

export interface BookingPeriodOption {
  id: string;
  label: string;
  range: string;
}

const VALID_ICON_KEYS = new Set<ServiceIconKey>([
  'scissors',
  'flame',
  'sparkles',
  'droplets',
  'user',
  'wind',
]);

/**
 * Resolve caminhos de imagens locais (/assets/...) para funcionar tanto em localhost
 * quanto em subpastas do GitHub Pages (ex: https://usuario.github.io/barbearia/).
 */
export function resolveAssetUrl(rawPath: string | undefined | null): string {
  const trimmed = (rawPath ?? '').trim();
  if (!trimmed) {
    return '';
  }
  if (/^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const metaEnv = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env;
  const rawBase = metaEnv?.BASE_URL ?? './';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const cleanRelativePath = trimmed.replace(/^\.\//, '').replace(/^\/+/, '');

  return `${normalizedBase}${cleanRelativePath}`;
}

/**
 * Converte valor numérico em Reais (ex: 40 ou 19.5) para centavos e texto formatado ("R$ 40,00").
 */
export function formatPriceFromReais(priceReais: number): {
  priceCents: number;
  price: string;
} {
  const safeReais = Number.isFinite(priceReais) ? Math.max(0, priceReais) : 0;
  const priceCents = Math.round(safeReais * 100);
  const integerPart = Math.floor(priceCents / 100);
  const decimalPart = String(priceCents % 100).padStart(2, '0');
  return {
    priceCents,
    price: `R$ ${integerPart},${decimalPart}`,
  };
}

function slugify(value: string, fallbackIndex: number): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || `item-${fallbackIndex + 1}`;
}

function normalizeIconKey(raw: string | undefined, fallback: ServiceIconKey): ServiceIconKey {
  if (raw && VALID_ICON_KEYS.has(raw as ServiceIconKey)) {
    return raw as ServiceIconKey;
  }
  return fallback;
}

export const SITE_CONTENT = siteContentJson;

export const BARBERSHOP_CONFIG = {
  brandName: SITE_CONTENT.brand.brandName,
  brandSuffix: SITE_CONTENT.brand.brandSuffix,
  fullName: SITE_CONTENT.brand.fullName,
  tagline: SITE_CONTENT.brand.tagline,
  cityShort: SITE_CONTENT.brand.cityShort,
  copyrightOwner: SITE_CONTENT.brand.copyrightOwner,
  barberName: SITE_CONTENT.about.barberName,
  barberSpecialty: SITE_CONTENT.about.barberSpecialty,

  whatsappNumber: SITE_CONTENT.contact.whatsappNumber,
  whatsappDisplay: SITE_CONTENT.contact.whatsappDisplay,

  barberBioLines: [
    SITE_CONTENT.about.bioHeadline,
    SITE_CONTENT.about.bioText,
    SITE_CONTENT.about.bioLinkText,
  ] as const,

  address: SITE_CONTENT.contact.address,
  hours: SITE_CONTENT.contact.hours,
  hoursNote: SITE_CONTENT.contact.hoursNote,
  mapsDirectUrl: SITE_CONTENT.contact.mapsDirectUrl,
  mapsEmbedUrl: SITE_CONTENT.contact.mapsEmbedUrl,

  instagramPrimaryHandle: SITE_CONTENT.social.instagramPrimaryHandle,
  instagramPrimaryUrl: SITE_CONTENT.social.instagramPrimaryUrl,
  instagramBackupHandle: SITE_CONTENT.social.instagramBackupHandle,
  instagramBackupUrl: SITE_CONTENT.social.instagramBackupUrl,

  logoImage: resolveAssetUrl(SITE_CONTENT.media.logoImage),
  heroImage: resolveAssetUrl(SITE_CONTENT.media.heroImage),
  barberPortraitImage: resolveAssetUrl(SITE_CONTENT.about.portraitImage),
};

export const HERO_CONTENT = SITE_CONTENT.hero;
export const ABOUT_CONTENT = SITE_CONTENT.about;
export const SECTIONS_CONTENT = SITE_CONTENT.sections;

export const SERVICE_FILTERS: Array<{ id: ServiceSectionFilter; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'cortes', label: 'Cortes' },
  { id: 'adicionais', label: 'Adicionais' },
  { id: 'alisamento-botox', label: 'Alisamento & Botox' },
  { id: 'planos', label: 'Planos Mensais' },
];

export const MAIN_CUT_SERVICES: BarbershopService[] = (servicesJson.mainCuts ?? []).map(
  (item, index) => {
    const { priceCents, price } = formatPriceFromReais(item.priceReais);
    return {
      id: item.id?.trim() || slugify(item.name, index),
      number: String(index + 1).padStart(2, '0'),
      name: item.name,
      kind: 'corte',
      categoryLabel: item.categoryLabel || 'Corte Principal',
      duration: item.duration || '45 min',
      priceCents,
      price,
      description: item.description,
      includedNote: item.includedNote || 'Acabamento (pezinho) e sobrancelha já inclusos no corte.',
      featured: Boolean(item.featured),
      iconKey: normalizeIconKey(item.iconKey, 'scissors'),
    };
  },
);

export const ADDON_SERVICES: BarbershopService[] = (servicesJson.addons ?? []).map(
  (item, index) => {
    const { priceCents, price } = formatPriceFromReais(item.priceReais);
    return {
      id: item.id?.trim() || slugify(item.name, index),
      number: String(index + 1).padStart(2, '0'),
      name: item.name,
      kind: 'adicional',
      categoryLabel: item.categoryLabel || 'Adicional',
      duration: item.duration || '20 min',
      priceCents,
      price,
      description: item.description,
      iconKey: normalizeIconKey(item.iconKey, 'sparkles'),
    };
  },
);

export const SMOOTHING_BOTOX_SERVICES: BarbershopService[] = (
  servicesJson.smoothingBotox ?? []
).map((item, index) => {
  const { priceCents, price } = formatPriceFromReais(item.priceReais);
  return {
    id: item.id?.trim() || slugify(item.name, index),
    number: String(index + 1).padStart(2, '0'),
    name: item.name,
    kind: 'tratamento',
    categoryLabel: item.categoryLabel || 'Alisamento & Botox',
    duration: item.duration || '30 min',
    priceCents,
    price,
    description: item.description,
    iconKey: normalizeIconKey(item.iconKey, 'wind'),
  };
});

export const OPTIONAL_EXTRAS: BarbershopService[] = [
  ...ADDON_SERVICES,
  ...SMOOTHING_BOTOX_SERVICES,
];

export const MONTHLY_PLANS: MonthlyPlan[] = (servicesJson.monthlyPlans ?? []).map((item, index) => {
  const { priceCents, price } = formatPriceFromReais(item.priceReais);
  return {
    id: item.id?.trim() || slugify(item.name, index),
    number: String(index + 1).padStart(2, '0'),
    name: item.name,
    badgeLabel: item.badgeLabel || 'Plano Mensal',
    priceCents,
    price,
    billingCycle: item.billingCycle || '/mês',
    description: item.description,
    features: Array.isArray(item.features) ? item.features : [],
    featured: Boolean(item.featured),
  };
});

export const GALLERY_PHOTOS: GalleryPhoto[] = (galleryJson.photos ?? []).map((item, index) => ({
  id: item.id?.trim() || slugify(item.title, index),
  title: item.title,
  category: item.category,
  targetServiceId: item.targetServiceId || undefined,
  targetAddonId: (item as { targetAddonId?: string }).targetAddonId || undefined,
  description: item.description,
  imageUrl: resolveAssetUrl(item.imageUrl),
  alt: item.alt || item.title,
  imagePositionClass: item.focalPoint === 'center' ? 'object-center' : 'object-[50%_20%]',
}));

export const BOOKING_PERIODS: BookingPeriodOption[] = SITE_CONTENT.bookingPeriods ?? [
  { id: 'Manhã (09h – 12h)', label: 'Manhã', range: '09h – 12h' },
  { id: 'Tarde (13h – 18h)', label: 'Tarde', range: '13h – 18h' },
  { id: 'Noite (18h – 20h)', label: 'Noite', range: '18h – 20h' },
];
