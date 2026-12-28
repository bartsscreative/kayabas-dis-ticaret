import type { Locale } from '@/i18n/locales';
import type { PageId } from '@/i18n/routes';
import { HomePage } from './home/home-page';
import { InteriorPage } from './interior/interior-page';
import { SiteFooter, SiteHeader } from './site-shell';

const overlayHeader = new Set<PageId>(['home', 'company', 'trade', 'network', 'logistics', 'partnership', 'contact']);

export function SitePage({ locale, page }: { locale: Locale; page: PageId }) {
  return (
    <>
      <SiteHeader locale={locale} page={page} overlay={overlayHeader.has(page)} />
      {page === 'home' ? <HomePage locale={locale} /> : (
        <InteriorPage key={locale + page} locale={locale} page={page} />
      )}
      <SiteFooter locale={locale} />
    </>
  );
}
