export type Lang = 'es' | 'en';

export interface RoutePair {
  es: string;
  en: string;
}

export const SITE_URL = 'https://www.atom-uas.com';

export const ROUTE_PAIRS: Record<string, RoutePair> = {
  home: { es: '/', en: '/en/' },
  whatIsAtom: { es: '/que-es-atom/', en: '/en/what-is-atom/' },
  services: { es: '/servicios/', en: '/en/services/' },
  resources: { es: '/recursos/', en: '/en/resources/' },
  media: { es: '/media/', en: '/en/news/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  legal: { es: '/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
};

export const HISTORICAL_NEWS_SLUGS = [
  '/atom-mejora-sus-procesos-y-amplia-accion-comercial/',
  '/balance-de-un-ano-intenso-para-atom/',
  '/atom-elegido-en-bfaero-fase-de-consolidacion/',
];

export const OFFICIAL_COUNTRIES = [
  {
    continentEs: 'Europa',
    continentEn: 'Europe',
    count: 9,
    countries: [
      { code: 'ES', es: 'España', en: 'Spain', x: 468, y: 178 },
      { code: 'PT', es: 'Portugal', en: 'Portugal', x: 454, y: 180 },
      { code: 'FR', es: 'Francia', en: 'France', x: 486, y: 154 },
      { code: 'IT', es: 'Italia', en: 'Italy', x: 520, y: 170 },
      { code: 'GB', es: 'Reino Unido', en: 'United Kingdom', x: 472, y: 128 },
      { code: 'IE', es: 'Irlanda', en: 'Ireland', x: 454, y: 128 },
      { code: 'GR', es: 'Grecia', en: 'Greece', x: 552, y: 184 },
      { code: 'BG', es: 'Bulgaria', en: 'Bulgaria', x: 556, y: 168 },
      { code: 'RO', es: 'Rumanía', en: 'Romania', x: 556, y: 152 },
    ],
  },
  {
    continentEs: 'América',
    continentEn: 'Americas',
    count: 3,
    countries: [
      { code: 'CL', es: 'Chile', en: 'Chile', x: 282, y: 360 },
      { code: 'PA', es: 'Panamá', en: 'Panama', x: 256, y: 274 },
      { code: 'PR', es: 'Puerto Rico', en: 'Puerto Rico', x: 294, y: 248 },
    ],
  },
  {
    continentEs: 'África',
    continentEn: 'Africa',
    count: 1,
    countries: [
      { code: 'MA', es: 'Marruecos', en: 'Morocco', x: 462, y: 204 },
    ],
  },
  {
    continentEs: 'Asia',
    continentEn: 'Asia',
    count: 1,
    countries: [
      { code: 'UZ', es: 'Uzbekistán', en: 'Uzbekistan', x: 650, y: 174 },
    ],
  },
  {
    continentEs: 'Oceanía',
    continentEn: 'Oceania',
    count: 2,
    countries: [
      { code: 'AU', es: 'Australia', en: 'Australia', x: 850, y: 355 },
      { code: 'NZ', es: 'Nueva Zelanda', en: 'New Zealand', x: 942, y: 392 },
    ],
  },
] as const;

export const COMPANY_LEGAL = {
  legalName: 'SOLUCIONES DE DIGITALIZACION MAP SLU',
  tradeName: 'SDMAP',
  brandName: 'ATOM / SDMAP',
  nif: 'B06864599',
  address: 'Viveiro de Empresas. Pazo de Feiras E Co, 0. 27004 Lugo, España',
  phone: '+34 722 233 458',
  email: 'info@atom-uas.com',
  linkedin: 'https://es.linkedin.com/company/aerotools-uav',
};

export const SITE = {
  name: 'ATOM UAS',
  metrics: {
    mwEs: '26.214',
    mwEn: '26,214',
    mwPre2026Es: '18.614',
    mwPre2026En: '18,614',
    mw2026Es: '7.600',
    mw2026En: '7,600',
    plants: '731',
    countries: '16',
    continents: 5,
    years: '13+',
    foundedYear: 2013,
  },
};
