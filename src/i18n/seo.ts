import type { Translation } from './interior';
import type { PageId } from './routes';

type SearchCopy = { title: Translation; description: Translation };
export const pageSearchCopy = {
  home: {
    title: ['Uluslararası Ürün Ticareti', 'International Product Trade'],
    description: ['Kayabaş Makina Dış Ticaret’in uluslararası ürün ticareti, stratejik tedarik ve ticari iş ortaklığı yaklaşımını keşfedin.', 'Explore Kayabaş Makina Foreign Trade’s approach to international product trade, strategic sourcing and business partnerships.'],
  },
  company: {
    title: ['Kurumsal Kimlik ve Ticaret Yaklaşımı', 'Company and Trade Approach'],
    description: ['Ürün seçimi, hedef pazar değerlendirmesi ve uluslararası iş birliği üzerine kurumsal yaklaşımımızı inceleyin.', 'Learn about our approach to product selection, target-market assessment and international collaboration.'],
  },
  sectors: {
    title: ['Sektörler ve Ürün Tedariki', 'Industries and Product Sourcing'],
    description: ['Ürün portföyü, uluslararası ticaret ve stratejik tedarik başlıklarına göz atın.', 'Explore the product portfolio, international trade and strategic sourcing.'],
  },
  products: {
    title: ['Ürün Portföyü', 'Product Portfolio'],
    description: ['Onaylı ürünler yayımlandığında portföyde yer alır. Ürün adı, miktar ve hedef ülkeyi belirterek bir ticari talep hazırlayın.', 'Approved products appear in the portfolio as they are published. Prepare a commercial inquiry with the product, quantity and destination.'],
  },
  trade: {
    title: ['İthalat ve İhracat Planlaması', 'Import and Export Planning'],
    description: ['İthalat ve ihracat talepleri için ürün, miktar, hedef pazar, ticari koşullar ve satın alma adımlarını değerlendirin.', 'Define an import or export inquiry around the product, quantity, target market, commercial terms and procurement.'],
  },
  network: {
    title: ['Küresel Pazarlar ve Etkileşimli Küre', 'Global Markets and Interactive Globe'],
    description: ['Türkiye merkezli mat dünya küresinde küresel pazarların coğrafyasını keşfedin.', 'Explore the geography of global markets on an interactive globe centred on Türkiye.'],
  },
  logistics: {
    title: ['Stratejik Tedarik', 'Strategic Sourcing'],
    description: ['Pazar ve ürün araştırması, üretici seçimi, müzakere, satın alma ve kalite kontrol için önerilen süreç modelini inceleyin.', 'Review a proposed sourcing process covering market research, manufacturer selection, negotiation, purchasing and quality control.'],
  },
  partnership: {
    title: ['Uluslararası İş Ortaklığı', 'International Business Partnerships'],
    description: ['Tedarikçi, distribütör veya ticari iş ortaklığı seçeneğini belirleyin ve iş birliği önerinizi paylaşın.', 'Choose a supplier, distributor or commercial partnership inquiry and outline how you would like to collaborate.'],
  },
  media: {
    title: ['Medya Merkezi ve Kurumsal Yayınlar', 'Media Centre and Corporate Publications'],
    description: ['Onaylı haberler, duyurular, kurumsal dokümanlar ve kataloglar yayımlandığında medya merkezinde yer alır.', 'Find approved corporate news, announcements, documents and catalogues as they are published.'],
  },
  contact: {
    title: ['Kurumsal İletişim', 'Corporate Contact'],
    description: ['Ürün, tedarik veya uluslararası ticaret ihtiyacınızı kurumsal iletişim formunda paylaşın.', 'Use the contact form to outline your product, sourcing or international trade requirements.'],
  },
  quote: {
    title: ['B2B Ticari Talep ve PDF Özeti', 'B2B Commercial Inquiry and PDF Summary'],
    description: ['Firma bilgilerini ve ticari talebini dört adımda gir. Talep taslağını PDF olarak indir.', 'Enter your company details and commercial requirements in four steps, then download a PDF summary.'],
  },
} satisfies Record<PageId, SearchCopy>;
