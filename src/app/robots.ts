import type { MetadataRoute } from 'next';
import { siteIndexable, siteUrl } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  if (!siteIndexable || !siteUrl) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteUrl).href,
  };
}
