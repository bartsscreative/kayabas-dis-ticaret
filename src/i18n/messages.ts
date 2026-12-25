import type { Locale } from './locales';
import type { PageId } from './routes';

type Messages = {
  navigation: string;
  language: string;
  skipToContent: string;
  placeholder: string;
  pages: Record<PageId, string>;
};

export const messages = {
  tr: {
    navigation: 'Ana menü',
    language: 'Dil seçimi',
    skipToContent: 'İçeriğe geç',
    placeholder: 'Bu sayfanın içeriği hazırlanıyor.',
    pages: {
      home: 'Ana Sayfa',
      company: 'Kurumsal',
      sectors: 'Faaliyet Alanları',
      products: 'Ürün Portföyü',
      trade: 'İthalat ve İhracat',
      network: 'Global Ticaret Ağı',
      logistics: 'Tedarik ve Lojistik',
      partnership: 'İş Ortaklığı',
      media: 'Medya Merkezi',
      contact: 'İletişim',
      quote: 'Teklif Talebi',
    },
  },
  en: {
    navigation: 'Main navigation',
    language: 'Language selection',
    skipToContent: 'Skip to content',
    placeholder: 'This page is being prepared.',
    pages: {
      home: 'Home',
      company: 'Company',
      sectors: 'Business Areas',
      products: 'Product Portfolio',
      trade: 'Import and Export',
      network: 'Global Trade Network',
      logistics: 'Supply and Logistics',
      partnership: 'Partnership',
      media: 'Media Centre',
      contact: 'Contact',
      quote: 'Request a Quote',
    },
  },
} satisfies Record<Locale, Messages>;
