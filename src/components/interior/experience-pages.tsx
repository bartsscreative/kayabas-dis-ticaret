import { GlobePanel } from '@/components/home/globe-panel';
import { SourcingProcess } from '@/components/home/sourcing-process';
import { homeCopy } from '@/i18n/home';
import { headings, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { ApprovedServices, InnerPhoto, InteriorHero, InteriorLink } from './primitives';

export function NetworkPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  return (
    <>
      <section className="network-view dark-surface">
        <div className="shell continental-grid network-view-layout">
          <div className="network-view-heading">
            <p className="inner-eyebrow">{nav.network}</p>
            <h1>{t(headings.network)}</h1>
            <p className="inner-intro">{homeCopy[locale].network.body}</p>
          </div>
          <GlobePanel copy={homeCopy[locale].globe} />
        </div>
      </section>
      <section className="shell network-notes inner-section" data-inner-reveal>
        <div><p className="inner-eyebrow">{t(['Pazar değerlendirmesi', 'Market assessment'])}</p><h2>{t(['Her pazarın koşulları farklıdır.', 'Every market has distinct requirements.'])}</h2></div>
        <div>
          <p>{t(['Hedef pazarı değerlendirirken ürün gereksinimleri, satın alma koşulları ve satış kanalları birlikte incelenir.', 'Assessing a target market brings together product requirements, purchasing terms and sales channels.'])}</p>
          <div className="inner-actions"><InteriorLink locale={locale} page="trade">{nav.trade}</InteriorLink></div>
        </div>
      </section>
    </>
  );
}

export function LogisticsPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  return (
    <>
      <InteriorHero locale={locale} name={nav.logistics} title={t(headings.logistics)} image="sourcing"
        intro={t(['Ürün gereksinimlerini, üretici seçeneklerini ve satın alma koşullarını birlikte değerlendirin.', 'Evaluate product requirements, manufacturer options and purchasing terms together.'])}>
        <InteriorLink locale={locale} page="quote" primary>{nav.quote}</InteriorLink>
      </InteriorHero>
      <section className="shell inner-section sourcing-interior">
        <div>
          <h2>{t(['Önerilen tedarik süreci', 'Proposed sourcing process'])}</h2>
          <p className="inner-intro">{homeCopy[locale].sourcing.body}</p>
          <InnerPhoto locale={locale} image="quality" />
        </div>
        <SourcingProcess locale={locale} />
      </section>
      <div className="shell inner-section inner-handoff">
        <div>
          <p className="inner-eyebrow">{homeCopy[locale].operations.label}</p>
          <h2>{t(['Ticari operasyonları planlamak.', 'Planning trade operations.'])}</h2>
          <p className="inner-intro">{homeCopy[locale].operations.body}</p>
        </div>
        <InteriorLink locale={locale} page="trade">{nav.trade}</InteriorLink>
      </div>
      <ApprovedServices locale={locale} page="logistics" />
    </>
  );
}
