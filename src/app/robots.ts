import type { MetadataRoute } from 'next';
import { siteIndexable, siteUrl } from '@/config/site';
import { publicPath } from '@/config/public-path';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!siteIndexable || !siteUrl) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL(publicPath('/sitemap.xml'), siteUrl).href,
  };
}
