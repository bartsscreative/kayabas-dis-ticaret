import type { Translation } from '@/i18n/interior';
import type { PublishedDocument, PublishedUrl } from './publications';

export type ProductCategory = 'machinery' | 'components';
export type Product = {
  id: string;
  category: ProductCategory;
  name: Translation;
  summary: Translation;
  images?: readonly { src: PublishedUrl; alt: Translation }[];
  specifications: readonly { label: Translation; value: Translation }[];
  catalogues?: readonly PublishedDocument[];
};

// Replace the empty collection only with approved product records.
export const products: readonly Product[] = [];
