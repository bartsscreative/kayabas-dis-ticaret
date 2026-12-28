import type { MetadataRoute } from 'next';
import { siteIndexable, siteUrl } from '@/config/site';
import { publicPath } from '@/config/public-path';
import { locales } from '@/i18n/locales';
import { pageIds, pagePath } from '@/i18n/routes';
import { languageAlternates } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIndexable || !siteUrl) return [];
  const origin = siteUrl;

  return pageIds.flatMap((page) => {
    const languages = languageAlternates(page, origin);

    return locales.map((locale) => ({
      url: new URL(publicPath(pagePath(locale, page)), origin).href,
      alternates: { languages },
    }));
  });
}
