import type { MetadataRoute } from 'next';
import { searchAgents, searchCrawl, siteUrl, trainingAgents, trainingCrawl } from '@/config/site';
import { staticDemo } from '@/config/public-path';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', ...(searchCrawl ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) },
      { userAgent: searchAgents, ...(searchCrawl || staticDemo ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) },
      { userAgent: trainingAgents, ...(trainingCrawl ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) },
    ],
    ...(searchCrawl && siteUrl && { sitemap: new URL('/sitemap.xml', siteUrl).href }),
  };
}
