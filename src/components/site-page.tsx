import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import type { PageId } from '@/i18n/routes';
import { HomePage } from './home/home-page';
import { SiteFooter, SiteHeader } from './site-shell';

export function SitePage({ locale, page }: { locale: Locale; page: PageId }) {
  const copy = messages[locale];

  return (
    <>
      <SiteHeader locale={locale} page={page} />
      {page === 'home' ? <HomePage locale={locale} /> : (
        <main id="content" tabIndex={-1} className="shell interior-page">
          <h1>{copy.pages[page]}</h1>
          <p>{copy.placeholder}</p>
        </main>
      )}
      <SiteFooter locale={locale} />
    </>
  );
}
