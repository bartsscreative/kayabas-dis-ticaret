import { isIP } from 'node:net';
import { staticDemo } from './public-path';

const configuredUrl = process.env.SITE_URL?.trim();

function parseSiteOrigin(value: string): URL {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.href !== `${url.origin}/`) {
    throw new Error('SITE_URL must be an HTTPS origin without credentials, a path, a query or a fragment.');
  }
  const host = url.hostname.replace(/\.$/u, '').replace(/^\[|\]$/gu, '');
  if (!host.includes('.') || isIP(host) || /\.(?:localhost|local|internal|test|invalid|example)$/u.test(host)) {
    throw new Error('SITE_URL must use the verified public domain.');
  }
  return url;
}

export const siteUrl = !staticDemo && !process.env.NEXT_PUBLIC_SITE_BASE_PATH && configuredUrl
  ? parseSiteOrigin(configuredUrl)
  : undefined;
export const siteIndexable = !staticDemo && Boolean(siteUrl && process.env.SITE_INDEXABLE === 'true');
export const searchCrawl = siteIndexable && process.env.SITE_CRAWL_SEARCH !== 'false';
export const trainingCrawl = siteIndexable && process.env.SITE_CRAWL_TRAINING === 'true';
export const searchAgents = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Applebot', 'DuckDuckBot'];
export const trainingAgents = ['GPTBot', 'Google-Extended', 'ClaudeBot', 'Applebot-Extended', 'CCBot'];
