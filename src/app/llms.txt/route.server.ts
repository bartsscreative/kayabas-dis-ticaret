import { searchCrawl, siteUrl } from '@/config/site';
import { company, companyNames } from '@/data/company';
import { local } from '@/i18n/interior';
import { locales } from '@/i18n/locales';
import { pageIds, pagePath } from '@/i18n/routes';
import { pageSearchCopy } from '@/i18n/seo';

export const dynamic = 'force-static';

export function GET() {
  if (!searchCrawl || !siteUrl || process.env.SITE_LLMSTXT !== 'true') {
    return new Response(null, { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
  }
  const origin = siteUrl;
  const sections = locales.map((locale) => [
    locale === 'tr' ? '## Türkçe' : '## English',
    ...pageIds.map((page) => {
      const copy = pageSearchCopy[page];
      return '- [' + local(locale, copy.title) + '](' + new URL(pagePath(locale, page), origin).href + '): ' + local(locale, copy.description);
    }),
  ].join('\n'));
  const guide = ['# ' + companyNames[0], '> ' + company.description[0], ...sections].join('\n\n');
  return new Response(guide + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
