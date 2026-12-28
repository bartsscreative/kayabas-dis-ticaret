import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locales';
import type { PageId } from '@/i18n/routes';
import { SiteFooter, SiteHeader } from './site-shell';

const overlayHeader = new Set<PageId>(['home', 'company', 'trade', 'network', 'logistics', 'partnership', 'contact']);

export function SitePage({ locale, page, children }: { locale: Locale; page: PageId; children: ReactNode }) {
  return (
    <>
      <SiteHeader locale={locale} page={page} overlay={overlayHeader.has(page)} />
      {children}
      <SiteFooter locale={locale} />
    </>
  );
}
