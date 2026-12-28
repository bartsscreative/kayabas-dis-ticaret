import type { Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';

export type ProductCategory = 'machinery' | 'components';
export type Product = {
  id: string;
  category: ProductCategory;
  name: Translation;
  summary: Translation;
  specifications: readonly { label: Translation; value: Translation }[];
};

export type MediaCategory = 'news' | 'announcements';
export type Article = {
  id: string;
  category: MediaCategory;
  title: Translation;
  excerpt: Translation;
  date: string;
  body: readonly Translation[];
};

export type Document = {
  title: Translation;
  href: `/${string}` | `https://${string}`;
};

export type ContactDetails = {
  address?: Translation;
  phone?: string;
  email?: string;
  mapEmbed?: `https://${string}`;
  mapLink?: `https://${string}`;
};

// Populate only from approved sources. An empty collection is a deliberate, supported state.
export const approvedProducts: readonly Product[] = [];
export const approvedArticles: readonly Article[] = [];
export const approvedDocuments: Readonly<Record<Locale, readonly Document[]>> = { tr: [], en: [] };
export const approvedContact: Readonly<Partial<ContactDetails>> = {};
