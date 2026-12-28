import { sceneImages } from '@/components/home/scene-picture';
import { SiteLink } from '@/components/site-link';
import { headings, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { company, companyNames } from '@/data/company';
import { EnquiryForm } from './enquiry-form';
import { InteriorHero, InteriorLink } from './primitives';

export function PartnershipPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  return (
    <>
      <InteriorHero locale={locale} name={nav.partnership} title={t(headings.partnership)} composition="centre" image={sceneImages.partnership}
        intro={t(['Tedarikçi, distribütör veya ticari iş ortağı başvurusunu seçin. Firma bilgilerinizi ve iş birliği önerinizi formda paylaşın.', 'Choose a supplier, distributor or commercial partnership application. Enter your company details and describe how you would like to work together.'])}>
        <a href="#basvuru" className="outline-link outline-link--gold">{t(['Başvuru taslağı', 'Application draft'])}</a>
      </InteriorHero>
      <section className="shell inner-section partnership-paths" data-inner-reveal>
        <article><p className="inner-eyebrow">{t(['Tedarikçi iş birliği', 'Supplier collaboration'])}</p><h2>{t(['Ürün ve tedarik kapsamı.', 'Products and sourcing scope.'])}</h2><p>{t(['Ürün grubunuzu, kapasiteyi ve teslim seçeneklerinizi paylaşabileceğiniz bir görüşme başlatın.', 'Start a conversation about your product group, capacity and delivery options.'])}</p></article>
        <article><p className="inner-eyebrow">{t(['Distribütör iş birliği', 'Distributor collaboration'])}</p><h2>{t(['Dağıtım ve pazar yaklaşımı.', 'Distribution and market approach.'])}</h2><p>{t(['Hedef pazarınızı, dağıtım modelinizi ve ilgilendiğiniz ürün gruplarını tarif edin.', 'Describe your target market, distribution model and product interests.'])}</p></article>
      </section>
      <section className="shell inner-section enquiry-layout" id="basvuru">
        <div>
          <p className="inner-eyebrow">{t(['Başvuru', 'Application'])}</p>
          <h2>{t(['İş birliği fikrinizi paylaşın.', 'Tell us about your partnership idea.'])}</h2>
        </div>
        <EnquiryForm locale={locale} kind="partnership" />
      </section>
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  const location = company.contact;
  const contactInfo = Boolean(location.address || location.phone || location.email);
  return (
    <>
      <InteriorHero locale={locale} name={nav.contact} title={t(headings.contact)} image={sceneImages.contact}
        intro={t(['Ürün, tedarik ve dış ticaret ihtiyaçlarınızı paylaşın.', 'Tell us about your product, sourcing or international trade needs.'])}>
        <a href="#mesaj" className="outline-link outline-link--gold">{t(['Mesaj taslağı', 'Message draft'])}</a>
        <InteriorLink locale={locale} page="quote">{nav.quote}</InteriorLink>
      </InteriorHero>
      <section className="shell inner-section enquiry-layout contact-workbench" id="mesaj">
        <aside className="contact-info">
          <p className="inner-eyebrow">{t(['Kurumsal iletişim', 'Corporate contact'])}</p>
          <h2>{t(companyNames)}</h2>
          {contactInfo ? <address>
            {location.address && <p>{t(location.address)}</p>}
            {location.phone && <p>{location.phone}</p>}
            {location.email && <p>{location.email}</p>}
          </address> : <p>{t(['Doğrulanmış kurumsal iletişim bilgileri yayımlandığında burada gösterilecek.', 'Verified corporate contact information will appear here when published.'])}</p>}
          <div className="contact-map">
            <h3>{t(['Konum', 'Location'])}</h3>
            {location.mapEmbed && <iframe src={location.mapEmbed} title={t(['Ofis konumu', 'Office location'])} loading="lazy" referrerPolicy="no-referrer" />}
            {location.mapLink && <SiteLink href={location.mapLink}>{t(['Haritada açın', 'Open in maps'])}</SiteLink>}
            {!location.mapEmbed && !location.mapLink && <p>{t(['Harita doğrulanmış konum bilgisiyle açılacak.', 'The map will be available once the location is verified.'])}</p>}
          </div>
        </aside>
        <div>
          <h2 className="contact-form-title">{t(['Mesajınızı hazırlayın.', 'Prepare your message.'])}</h2>
          <EnquiryForm locale={locale} kind="contact" />
        </div>
      </section>
    </>
  );
}
