import { companyNames } from '@/data/company';
import { staticDemo } from './public-path';

export const siteName = companyNames[0];

const configuredUrl = process.env.SITE_URL?.trim();

function parseSiteOrigin(value: string): URL {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.href !== `${url.origin}/`) {
    throw new Error('SITE_URL must be an HTTPS origin without credentials, a path, a query or a fragment.');
  }
  return url;
}

export const siteUrl = configuredUrl ? parseSiteOrigin(configuredUrl) : undefined;
export const siteIndexable = !staticDemo && Boolean(siteUrl && process.env.SITE_INDEXABLE === 'true');
