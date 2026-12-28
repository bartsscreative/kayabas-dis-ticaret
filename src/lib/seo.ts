import type { Metadata } from 'next';
import { siteIndexable, siteName, siteUrl } from '@/config/site';
import { publicPath } from '@/config/public-path';
import { defaultLocale, locales, type Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pagePath, type PageId } from '@/i18n/routes';

export function languageAlternates(page: PageId, origin?: URL): Record<string, string> {
  const href = (locale: Locale) => {
    const path = publicPath(pagePath(locale, page));
    return origin ? new URL(path, origin).href : path;
  };

  return Object.fromEntries([
    ...locales.map((locale) => [locale, href(locale)] as const),
    ['x-default', href(defaultLocale)] as const,
  ]);
}

export function pageMetadata(locale: Locale, page: PageId): Metadata {
  const title = page === 'home' ? siteName : `${messages[locale].pages[page]} | ${siteName}`;
  const path = publicPath(pagePath(locale, page));

  return {
    title,
    robots: { index: siteIndexable, follow: siteIndexable },
    openGraph: {
      title,
      siteName,
      type: 'website',
      ...(siteUrl && { url: path }),
    },
    ...(siteUrl && {
      metadataBase: siteUrl,
      alternates: { canonical: path, languages: languageAlternates(page) },
    }),
  };
}
