import type { Metadata } from 'next';
import { siteIndexable, siteUrl } from '@/config/site';
import { companyNames } from '@/data/company';
import { local } from '@/i18n/interior';
import { defaultLocale, locales, type Locale } from '@/i18n/locales';
import { pagePath, type PageId } from '@/i18n/routes';
import { pageSearchCopy } from '@/i18n/seo';
import { continentalMedia, continentalPhotoPath, type ContinentalImageId } from '@/data/continental-media';

const socialImages = {
  home: 'hero', company: 'hero', sectors: 'industrial', products: 'industrial', trade: 'commerce',
  network: 'commerce', logistics: 'sourcing', partnership: 'partnership', media: 'commerce', contact: 'contact',
  quote: 'contact',
} as const satisfies Record<PageId, ContinentalImageId>;

export function languageAlternates(page: PageId, origin: URL): Record<string, string> {
  const href = (locale: Locale) => new URL(pagePath(locale, page), origin).href;
  return Object.fromEntries([
    ...locales.map((locale) => [locale, href(locale)] as const),
    ['x-default', href(defaultLocale)] as const,
  ]);
}

export function pageMetadata(locale: Locale, page: PageId): Metadata {
  const content = pageSearchCopy[page];
  const siteName = local(locale, companyNames);
  const title = local(locale, content.title) + ' | ' + siteName;
  const description = local(locale, content.description);
  const canonical = siteUrl && new URL(pagePath(locale, page), siteUrl).href;
  const image = socialImages[page];
  const socialImage = siteUrl && {
    url: new URL(image === 'hero'
      ? continentalPhotoPath(image, 'wide', 1200, 'webp')
      : continentalPhotoPath(image, 'desktop', 1280, 'webp'), siteUrl),
    alt: continentalMedia[image].alt[locale],
  };
  return {
    title,
    description,
    robots: { index: siteIndexable, follow: siteIndexable },
    openGraph: {
      title, description, siteName, type: 'website',
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      alternateLocale: [locale === 'tr' ? 'en_US' : 'tr_TR'],
      ...(canonical && { url: canonical }),
      ...(socialImage && { images: [socialImage] }),
    },
    twitter: {
      card: socialImage ? 'summary_large_image' : 'summary',
      title, description,
      ...(socialImage && { images: [socialImage] }),
    },
    ...(siteUrl && canonical && {
      metadataBase: siteUrl,
      alternates: { canonical, languages: languageAlternates(page, siteUrl) },
    }),
  };
}
