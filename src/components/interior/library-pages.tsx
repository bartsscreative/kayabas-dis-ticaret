import { sceneImages } from '@/components/home/scene-picture';
import { headings, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { products } from '@/data/portfolio';
import { articles, documents } from '@/data/publications';
import { MediaLibrary, ProductLibrary } from './libraries';
import { InteriorHero } from './primitives';

export function ProductsPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  return (
    <>
      <InteriorHero locale={locale} name={messages[locale].pages.products} title={t(headings.products)} image={sceneImages.industry} composition="split"
        intro={t(['Uluslararası ürün tedariki için teknik gereksinimleri, miktarı ve teslimat ülkesini belirleyin. Bu bilgileri teklif taslağına ekleyin.', 'To plan international sourcing, identify the specifications, quantity and destination country. Add these details to your quote draft.'])} />
      <div className="shell inner-section"><ProductLibrary locale={locale} products={products} /></div>
    </>
  );
}

export function MediaPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  return (
    <>
      <InteriorHero locale={locale} name={messages[locale].pages.media} title={t(headings.media)} image={sceneImages.port} composition="split"
        intro={t(['Kurumsal haberler, duyurular ve onaylı dokümanlar tek yerde.', 'Find corporate news, announcements and approved documents in one place.'])} />
      <div className="shell inner-section"><MediaLibrary locale={locale} articles={articles} documents={documents} /></div>
    </>
  );
}
