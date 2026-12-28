import { Icon } from '@/components/icons';
import { company } from '@/data/company';
import { sceneImages } from '@/components/home/scene-picture';
import { SiteLink } from '@/components/site-link';
import { headings, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pagePath, type PageId } from '@/i18n/routes';
import { ApprovedServices, InnerPhoto, InteriorHero, InteriorLink } from './primitives';

export function CompanyPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  const values = [
    { title: ['Açıklık', 'Clarity'], body: ['İhtiyaçları, ticari koşulları ve sorumlulukları açıkça tanımlamak.', 'Define needs, commercial terms and responsibilities clearly.'] },
    { title: ['Özen', 'Care'], body: ['Ürün uygunluğu, dokümantasyon ve teslim koşullarını aynı dikkatle ele almak.', 'Give equal attention to product suitability, documentation and delivery terms.'] },
    { title: ['İş birliği', 'Collaboration'], body: ['Tedarikçi ve alıcı arasındaki iletişimi sürecin başından itibaren kurmak.', 'Establish communication between suppliers and buyers from the outset.'] },
  ] as const;
  return (
    <>
      <InteriorHero locale={locale} name={nav.company} title={t(headings.company)} image={sceneImages.industry}
        intro={t(company.description)}>
        <a className="outline-link" href="#marka">{t(['Markayı keşfedin', 'Explore the brand'])}<Icon name="down" /></a>
      </InteriorHero>
      <section className="shell company-story inner-section" id="marka" data-inner-reveal>
        <div>
          <p className="inner-eyebrow">{t(['Marka hikâyesi', 'Brand story'])}</p>
          <h2>{t(['Endüstri ile ticaretin kesiştiği yer.', 'Where industry and trade meet.'])}</h2>
          <p>{t(['Kayabaş Makina Dış Ticaret adı, üretim dünyasının ihtiyaçlarına dış ticaret bakışıyla yaklaşma fikrini taşır. Ürün seçimi, tedarik ve teslimatın birlikte düşünülmesi bu yaklaşımın temelidir.', 'The Kayabaş Makina Foreign Trade name reflects an idea: approach industrial needs from an international trade perspective. Product selection, sourcing and delivery are considered together.'])}</p>
        </div>
        <InnerPhoto locale={locale} image={sceneImages.port} />
      </section>
      <section className="shell company-principles inner-section" data-inner-reveal>
        <div><p className="inner-eyebrow">{t(['Vizyon', 'Vision'])}</p><h2>{t(['Sınır ötesi iş birliklerine alan açmak.', 'Make room for cross-border collaboration.'])}</h2></div>
        <div><p className="inner-eyebrow">{t(['Misyon', 'Mission'])}</p><h2>{t(['Ticari ihtiyaçları anlaşılır ve uygulanabilir adımlara dönüştürmek.', 'Turn commercial needs into clear, practical steps.'])}</h2></div>
      </section>
      <section className="shell inner-section" aria-labelledby="company-values" data-inner-reveal>
        <h2 id="company-values" className="inner-eyebrow">{t(['Kurumsal değerler', 'Corporate values'])}</h2>
        <div className="inner-values">
          {values.map(({title,body}) => <article key={title[0]}><h3>{t(title)}</h3><p>{t(body)}</p></article>)}
        </div>
        <div className="inner-actions"><InteriorLink locale={locale} page="partnership" gold>{nav.partnership}</InteriorLink></div>
      </section>
    </>
  );
}

const sectorAreas = [
  { id: 'products', image: sceneImages.industry, title: ['Endüstriyel ürün ve tedarik', 'Industrial products and sourcing'], body: ['Ürün ihtiyacını, teknik uygunluğu ve tedarik kapsamını değerlendirin.', 'Explore product requirements, technical suitability and sourcing scope.'] },
  { id: 'trade', image: sceneImages.port, title: ['Uluslararası ticaret', 'International trade'], body: ['İthalat, ihracat ve teslim koşullarına ilişkin süreçleri inceleyin.', 'Explore import, export and delivery processes.'] },
  { id: 'logistics', image: sceneImages.warehouse, title: ['Tedarik zinciri ve lojistik', 'Supply chain and logistics'], body: ['Taşıma ve depolama seçenekleriyle ilgili başlıkları keşfedin.', 'Explore transport and warehousing approaches.'] },
] as const satisfies readonly { id: PageId; image: typeof sceneImages.industry; title: Translation; body: Translation }[];

export function SectorsPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  return (
    <div className="shell inner-section sector-index">
      <header className="inner-index-title">
        <p className="inner-eyebrow">{messages[locale].pages.sectors}</p>
        <h1>{t(headings.sectors)}</h1>
        <p className="inner-intro">{t(['Dış ticaret başlıkları endüstriyel ürün tedariki, ithalat ve ihracat planlaması ile lojistiği kapsar. Talebin kapsamı ürün ve teslimat ihtiyacına göre netleşir.', 'The topics covered here are industrial sourcing, import and export planning, and logistics. The scope of an enquiry depends on the product and delivery requirements.'])}</p>
      </header>
      <div className="sector-grid">
        {sectorAreas.map(({ id, image, title, body }) => (
          <SiteLink className={'sector-panel sector-panel--' + id} key={id} href={pagePath(locale, id)} data-inner-reveal>
            <InnerPhoto locale={locale} image={image} decorative />
            <div className="sector-panel-copy">
              <h2>{t(title)}</h2><p>{t(body)}</p><span className="sector-arrow"><Icon name="arrow" /></span>
            </div>
          </SiteLink>
        ))}
      </div>
    </div>
  );
}

const tradeSteps = [
  { title: ['Talebi tanımlama', 'Define the request'], detail: ['Ürün, miktar, hedef pazar ve zaman aralığı belirlenir.', 'Identify the product, quantity, destination and timeframe.'] },
  { title: ['Koşulları değerlendirme', 'Assess terms'], detail: ['Gerekli dokümanlar, teslim ve ödeme koşulları gözden geçirilir.', 'Review documentation, delivery and payment terms.'] },
  { title: ['Sevkiyatı planlama', 'Plan shipment'], detail: ['Taşıma yöntemi, yükleme noktası ve beklenen teslim tarihi netleştirilir.', 'Agree the transport method, loading point and expected delivery date.'] },
  { title: ['Teslim ve takip', 'Delivery and follow-up'], detail: ['Teslim kayıtları ve açık konular ilgili taraflarla paylaşılır.', 'Share delivery records and outstanding items with the parties involved.'] },
] as const;

export function TradePage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  return (
    <>
      <InteriorHero locale={locale} name={nav.trade} title={t(headings.trade)} image={sceneImages.port} composition="centre"
        intro={t(['Teklif formunda İthalat veya İhracat seçin. Ürün, miktar ve teslimat ülkesini girerek talebinizi tanımlayın.', 'Choose Import or Export in the quote form. Enter the product, quantity and destination country to define your request.'])}>
        <InteriorLink locale={locale} page="quote" gold>{nav.quote}</InteriorLink>
      </InteriorHero>
      <section className="shell inner-section trade-columns" data-inner-reveal>
        <article><p className="inner-eyebrow">{t(['İthalat', 'Import'])}</p><h2>{t(['Tedarikten girişe.', 'From sourcing to arrival.'])}</h2><p>{t(['Tedarikçi seçimi, ürün uygunluğu, belge gereklilikleri ve teslim koşulları ithalat planının temel başlıklarıdır.', 'Supplier selection, product suitability, documentation and delivery terms are central to an import plan.'])}</p></article>
        <article><p className="inner-eyebrow">{t(['İhracat', 'Export'])}</p><h2>{t(['Pazardan teslimata.', 'From market to delivery.'])}</h2><p>{t(['Hedef pazar gereksinimleri, sipariş kapsamı ve sevkiyat takvimi ihracat hazırlığını şekillendirir.', 'Market requirements, order scope and the shipment schedule shape export preparations.'])}</p></article>
      </section>
      <section className="shell inner-section trade-process">
        <div className="trade-process-heading"><p className="inner-eyebrow">{t(['Süreç', 'Process'])}</p><h2>{t(['Bir ticari talep nasıl ilerler?', 'How does a trade request progress?'])}</h2></div>
        <ol>
          {tradeSteps.map(({title,detail}, i) => <li key={title[0]} data-inner-step><span aria-hidden="true">0{i+1}</span><div><h3>{t(title)}</h3><p>{t(detail)}</p></div></li>)}
        </ol>
        <div className="inner-actions">
          <InteriorLink locale={locale} page="quote" gold>{nav.quote}</InteriorLink>
          <InteriorLink locale={locale} page="partnership">{nav.partnership}</InteriorLink>
        </div>
      </section>
      <ApprovedServices locale={locale} page="trade" />
    </>
  );
}
