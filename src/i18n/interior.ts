import type { Locale } from './locales';

export type Translation = readonly [turkish: string, english: string];
export const local = (locale: Locale, text: Translation) => text[locale === 'tr' ? 0 : 1];

export const headings = {
  company: ['Ticarete uzun vadeli bir bakış.', 'A long view of trade.'],
  sectors: ['Ticaretin farklı alanlarını keşfedin.', 'Explore the different sides of trade.'],
  products: ['Ürünleri keşfedin.', 'Explore the portfolio.'],
  trade: ['Sınırlar arasında ticaret.', 'Trade across borders.'],
  network: ['Dünyaya Türkiye’den bakış.', 'A view of the world from Türkiye.'],
  logistics: ['Tedarik kararları araştırmayla başlar.', 'Sourcing decisions start with research.'],
  partnership: ['Birlikte çalışmanın yolları.', 'Ways to work together.'],
  media: ['Haberler, duyurular ve yayınlar.', 'News, announcements and publications.'],
  contact: ['Bir görüşme başlatalım.', 'Let’s start a conversation.'],
  quote: ['İhtiyacınızı birlikte netleştirelim.', 'Let’s define what you need.'],
} satisfies Record<string, Translation>;
