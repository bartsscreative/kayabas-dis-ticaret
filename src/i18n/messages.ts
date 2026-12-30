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
      sectors: 'Sektörler',
      products: 'Ürün Portföyü',
      trade: 'Uluslararası Ticaret',
      network: 'Küresel Pazarlar',
      logistics: 'Stratejik Tedarik',
      partnership: 'İş Ortaklığı',
      media: 'Medya Merkezi',
      contact: 'İletişim',
      quote: 'Ticari Talep',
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
      sectors: 'Industries',
      products: 'Product Portfolio',
      trade: 'International Trade',
      network: 'Global Markets',
      logistics: 'Strategic Sourcing',
      partnership: 'Business Partnerships',
      media: 'Media Centre',
      contact: 'Contact',
      quote: 'Commercial Inquiry',
    },
  },
} satisfies Record<Locale, Messages>;
