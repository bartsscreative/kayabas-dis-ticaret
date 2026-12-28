import { sceneImages } from '@/components/home/scene-picture';
import { headings, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { approvedArticles, approvedDocuments, approvedProducts } from './approved-content';
import { MediaLibrary, ProductLibrary } from './libraries';
import { InteriorHero } from './primitives';

export function ProductsPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  return (
    <>
      <InteriorHero name={messages[locale].pages.products} title={t(headings.products)} image={sceneImages.industry} composition="split"
        intro={t(['Ürün kategorileri ve teknik bilgiler için katalog. Belirli bir ihtiyacınız varsa teklif taslağında tarif edebilirsiniz.', 'Browse product categories and technical information. Describe a specific requirement in your quote draft.'])} />
      <div className="shell inner-section"><ProductLibrary locale={locale} products={approvedProducts} /></div>
    </>
  );
}

export function MediaPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  return (
    <>
      <InteriorHero name={messages[locale].pages.media} title={t(headings.media)} image={sceneImages.port} composition="split"
        intro={t(['Kurumsal haberler, duyurular ve onaylı dokümanlar tek yerde.', 'Find corporate news, announcements and approved documents in one place.'])} />
      <div className="shell inner-section"><MediaLibrary locale={locale} articles={approvedArticles} documents={approvedDocuments[locale]} /></div>
    </>
  );
}
