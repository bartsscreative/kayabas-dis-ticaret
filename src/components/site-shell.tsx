import { publicPath } from '@/config/public-path';
import { company, companyNames } from '@/data/company';
import { local } from '@/i18n/interior';
import { languageNames, locales, type Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pageIds, pagePath, type PageId } from '@/i18n/routes';
import { Icon } from './icons';
import { SiteLink } from './site-link';
import { SiteMenu } from './site-menu';

const primaryPages = ['company', 'products', 'trade', 'network'] as const;
const footerGroups = [
  ['sectors', 'products', 'trade', 'network', 'logistics'],
  ['company', 'partnership', 'media', 'contact', 'quote'],
] as const satisfies readonly (readonly PageId[])[];

function Wordmark({ locale }: { locale: Locale }) {
  return (
    <SiteLink className="wordmark" href={pagePath(locale, 'home')}>
      <img src={publicPath('/brand/kayabas-emblem.png')} width={34} height={34} alt="" />
      <span className="wordmark-text"><span>{company.brand.toLocaleUpperCase('tr')}</span>
      <small>{local(locale, company.division).toLocaleUpperCase(locale)}</small></span>
    </SiteLink>
  );
}

export function SiteHeader({ locale, page }: { locale: Locale; page: PageId }) {
  const copy = messages[locale];
  const links = (ids: readonly PageId[]) => ids.map((id) => (
    <li key={id}>
      <SiteLink href={pagePath(locale, id)} aria-current={page === id ? 'page' : undefined}>{copy.pages[id]}</SiteLink>
    </li>
  ));
  const languages = () => (
    <nav className="languages" aria-label={copy.language}>
      {locales.map((language) => (
        <SiteLink key={language} href={pagePath(language, page)} lang={language} hrefLang={language} aria-label={language.toUpperCase() + ' · ' + languageNames[language]} aria-current={language === locale ? 'true' : undefined}>
          {language.toUpperCase()}
        </SiteLink>
      ))}
    </nav>
  );
  const menuLabel = locale === 'tr' ? 'Menü' : 'Menu';

  return (
    <header className="site-header" id="site-top">
      <a className="skip-link" href="#content">{copy.skipToContent}</a>
      <div className="shell header-inner">
        <Wordmark locale={locale} />
        <nav className="primary-nav" aria-label={copy.navigation}><ul>{links(primaryPages)}</ul></nav>
        <div className="header-actions">
          {languages()}
          <SiteLink className="outline-link header-quote" href={pagePath(locale, 'quote')} aria-current={page === 'quote' ? 'page' : undefined}>
            {copy.pages.quote}<Icon name="arrow" />
          </SiteLink>
          <SiteMenu label={menuLabel} closeLabel={locale === 'tr' ? 'Kapat' : 'Close'}>
            <nav className="menu-links" aria-label={copy.navigation}><ul>{links(pageIds)}</ul></nav>
            <div className="menu-bottom">
              <Wordmark locale={locale} />
              {languages()}
            </div>
          </SiteMenu>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = messages[locale];
  const labels = locale === 'tr' ? ['Ticaret', 'Kurumsal'] : ['Trade', 'Company'];
  return (
    <footer className="site-footer dark-surface">
      <div className="shell">
        <div className="footer-call">
          <h2>{locale === 'tr' ? 'Dış ticareti birlikte planlayalım.' : 'Let’s plan your next trade project.'}</h2>
          <SiteLink className="outline-link outline-link--accent" href={pagePath(locale, 'contact')}>
            {locale === 'tr' ? 'İletişime geçin' : 'Get in touch'} <Icon name="arrow" />
          </SiteLink>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark locale={locale} />
            <p>{locale === 'tr' ? 'Uluslararası ürün ticareti.' : 'International product trade.'}</p>
            {company.social.length > 0 && <ul>{company.social.map(({name, href}) => <li key={href}><SiteLink href={href}>{name}</SiteLink></li>)}</ul>}
          </div>
          {footerGroups.map((group, index) => (
            <nav key={labels[index]} aria-label={labels[index]}>
              <h2>{labels[index]}</h2>
              <ul>{group.map((id) => <li key={id}><SiteLink href={pagePath(locale, id)}>{copy.pages[id]}</SiteLink></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-base">
          <small>© {local(locale, companyNames)}</small>
          <a className="footer-top" href="#site-top">{locale === 'tr' ? 'Sayfa başına dön' : 'Back to top'} <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  );
}
