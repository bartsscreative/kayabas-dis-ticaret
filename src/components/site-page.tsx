import { siteName } from '@/config/site';
import { languageNames, locales, type Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pageIds, pagePath, type PageId } from '@/i18n/routes';
import { SiteLink } from './site-link';

const linkClass = 'underline underline-offset-4 aria-[current]:font-semibold';

export function SitePage({ locale, page }: { locale: Locale; page: PageId }) {
  const copy = messages[locale];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
      <a className="sr-only focus:not-sr-only" href="#content">{copy.skipToContent}</a>
      <header className="grid gap-4 border-b py-5">
        <SiteLink className="w-fit font-semibold" href={pagePath(locale, 'home')}>{siteName}</SiteLink>
        <nav aria-label={copy.navigation}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {pageIds.map((id) => (
              <li key={id}>
                <SiteLink className={linkClass} href={pagePath(locale, id)} aria-current={id === page ? 'page' : undefined}>
                  {copy.pages[id]}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={copy.language}>
          <ul className="flex flex-wrap gap-4">
            {locales.map((language) => (
              <li key={language}>
                <SiteLink
                  className={linkClass}
                  href={pagePath(language, page)}
                  lang={language}
                  hrefLang={language}
                  aria-current={language === locale ? 'true' : undefined}
                >
                  {languageNames[language]}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="content" tabIndex={-1} className="grid gap-3 py-10 sm:py-16">
        <h1 className="text-2xl font-semibold">{copy.pages[page]}</h1>
        <p>{copy.placeholder}</p>
      </main>
    </div>
  );
}
