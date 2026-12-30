import type { Locale } from '@/i18n/locales';

type Photo = {
  file: string;
  alt: Record<Locale, string>;
  treatment: 'architecture' | 'commerce' | 'product' | 'sourcing';
  approvedFile?: string;
};

export const continentalMedia: Record<ContinentalImageId, Photo> = {
  hero: { file: '01_Hero_Architecture.jpg', alt: { tr: 'Modern kurumsal mimari', en: 'Modern corporate architecture' }, treatment: 'architecture' },
  commerce: { file: '02_Global_Commerce.jpg', alt: { tr: 'Uluslararası ürün ticareti', en: 'International product trade' }, treatment: 'commerce' },
  industrial: { file: '03_Industrial_Products.jpg', alt: { tr: 'Endüstriyel ürünler', en: 'Industrial products' }, treatment: 'product' },
  metal: { file: '04_Metal_Materials.jpg', alt: { tr: 'Metal ürünleri', en: 'Metal products' }, treatment: 'product' },
  agriculture: { file: '05_Agricultural_Products.jpg', alt: { tr: 'Tarım ürünleri', en: 'Agricultural products' }, treatment: 'product' },
  textiles: { file: '06_Textile_Products.jpg', alt: { tr: 'Tekstil ürünleri', en: 'Textile products' }, treatment: 'product' },
  raw: { file: '07_Raw_Materials.jpg', alt: { tr: 'Hammaddeler', en: 'Raw materials' }, treatment: 'product' },
  construction: { file: '08_Construction_Materials.jpg', alt: { tr: 'Yapı malzemeleri', en: 'Construction materials' }, treatment: 'product' },
  sourcing: { file: '09_Strategic_Sourcing.jpg', alt: { tr: 'Stratejik tedarik', en: 'Strategic sourcing' }, treatment: 'sourcing' },
  quality: { file: '10_Quality_Control.jpg', alt: { tr: 'Kalite kontrol', en: 'Quality control' }, treatment: 'sourcing' },
  partnership: { file: '11_Business_Partnership.jpg', alt: { tr: 'Ticari iş ortaklığı', en: 'Business partnership' }, treatment: 'commerce' },
  operations: { file: '12_Trade_Operations.jpg', alt: { tr: 'Ticari operasyon koordinasyonu', en: 'Trade operations coordination' }, treatment: 'sourcing' },
  contact: { file: '13_Contact_Architecture.jpg', alt: { tr: 'Kurumsal ofis mimarisi', en: 'Corporate office architecture' }, treatment: 'architecture' },
};

export type ContinentalImageId =
  | 'hero' | 'commerce' | 'industrial' | 'metal' | 'agriculture' | 'textiles' | 'raw' | 'construction'
  | 'sourcing' | 'quality' | 'partnership' | 'operations' | 'contact';

export const previewCategories = ['industrial', 'metal', 'agriculture', 'textiles', 'raw', 'construction'] as const;
