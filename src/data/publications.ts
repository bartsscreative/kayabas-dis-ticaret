import type { Translation } from '@/i18n/interior';

export type PublishedUrl = `/${string}` | `https://${string}`;
export type MediaCategory = 'news' | 'announcements';
export type Article = {
  id: string;
  category: MediaCategory;
  title: Translation;
  excerpt: Translation;
  date: string;
  body: readonly Translation[];
};
export type PublishedDocument = { title: Translation; href: PublishedUrl };

export const articles: readonly Article[] = [];
export const documents: readonly PublishedDocument[] = [];
