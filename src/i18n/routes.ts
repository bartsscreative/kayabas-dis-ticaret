import type { Locale } from './locales';

export const routes = {
  home: { tr: '', en: '' },
  company: { tr: 'kurumsal', en: 'company' },
  sectors: { tr: 'faaliyet-alanlari', en: 'business-areas' },
  products: { tr: 'urun-portfoyu', en: 'product-portfolio' },
  trade: { tr: 'ithalat-ve-ihracat', en: 'import-export' },
  network: { tr: 'global-ticaret-agi', en: 'global-trade-network' },
  logistics: { tr: 'tedarik-ve-lojistik', en: 'supply-logistics' },
  partnership: { tr: 'is-ortakligi', en: 'partnership' },
  media: { tr: 'medya-merkezi', en: 'media-centre' },
  contact: { tr: 'iletisim', en: 'contact' },
  quote: { tr: 'teklif-talebi', en: 'request-a-quote' },
} satisfies Record<string, Record<Locale, string>>;

export type PageId = keyof typeof routes;
export const pageIds = Object.keys(routes) as PageId[];

export function pagePath(locale: Locale, page: PageId): `/${string}` {
  const slug = routes[page][locale];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

export function findPage(locale: Locale, slug: string): PageId | undefined {
  return pageIds.find((page) => routes[page][locale] === slug);
}
