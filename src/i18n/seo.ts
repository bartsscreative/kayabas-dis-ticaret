import type { Translation } from './interior';
import type { PageId } from './routes';

type SearchCopy = { title: Translation; description: Translation };
export const pageSearchCopy = {
  home: {
    title: ['Endüstriyel Dış Ticaret', 'International Trade for Industry'],
    description: ['Endüstriyel ürün tedariki, ithalat, ihracat ve lojistik başlıklarını inceleyin. İhtiyacınızı dört adımda bir teklif taslağına dönüştürün.', 'Explore industrial sourcing, import and export planning, and logistics. Build a quote draft in four steps.'],
  },
  company: {
    title: ['Kurumsal Kimlik ve Yaklaşım', 'About Us and Our Trade Approach'],
    description: ['Kayabaş Makina Dış Ticaret’in vizyonunu ve ürün seçimi, tedarik ile teslimatı birlikte ele alan kurumsal yaklaşımını keşfedin.', 'Learn about Kayabaş Makina Foreign Trade and its approach to considering product selection, sourcing and delivery together.'],
  },
  sectors: {
    title: ['Dış Ticaret ve Endüstriyel Tedarik Alanları', 'Industrial Sourcing and Trade Topics'],
    description: ['Endüstriyel ürün tedariki, ithalat, ihracat ve tedarik zinciri planlaması için dış ticaret başlıklarını inceleyin.', 'Find guidance on industrial procurement, import and export, and supply chain planning, with links to each topic.'],
  },
  products: {
    title: ['Endüstriyel Ürün Portföyü', 'Industrial Product Portfolio'],
    description: ['Endüstriyel ürün kataloğunu ve kategorileri inceleyin. Ürün adı, miktar ve teslimat ülkesiyle bir teklif taslağı hazırlayın.', 'Explore the industrial product catalogue and its categories. Prepare a quote draft with the product, quantity and destination you need.'],
  },
  trade: {
    title: ['İthalat ve İhracat Planlaması', 'Import and Export Planning'],
    description: ['İthalat ve ihracat talepleri için ürün, miktar ve hedef pazarı tanımlayın. Belge, teslim koşulları ve sevkiyat adımlarını inceleyin.', 'See how to define an import or export request and plan its documentation, delivery terms and shipment.'],
  },
  network: {
    title: ['Global Ticaret Ağı ve Etkileşimli Küre', 'Global Trade Map and Interactive Globe'],
    description: ['Türkiye merkezli etkileşimli dünya küresini, uydu gece ışıklarını ve rota görselleştirmesi için kullanılan temsili örnekleri inceleyin.', 'Explore a globe centred on Türkiye, with satellite imagery at night and illustrative routes that explain how the map works.'],
  },
  logistics: {
    title: ['Tedarik Zinciri ve Lojistik Planlaması', 'Supply Chain and Logistics Planning'],
    description: ['Deniz, hava ve kara taşımacılığı ile depolama seçeneklerini yük tipi, teslim noktası ve takvime göre değerlendirin.', 'Compare sea, air and road freight and warehousing considerations for your cargo, delivery point and schedule.'],
  },
  partnership: {
    title: ['Endüstriyel İş Ortaklığı Başvurusu', 'International Business Partnership Enquiries'],
    description: ['Tedarikçi, distribütör veya ticari iş ortaklığı için başvuru türünü seçin ve iş birliği kapsamınızı bir taslakta açıklayın.', 'Choose a supplier, distributor or commercial partnership enquiry and outline how you would like to collaborate.'],
  },
  media: {
    title: ['Medya Merkezi ve Kurumsal Yayınlar', 'Media Centre and Corporate Publications'],
    description: ['Kayabaş Makina Dış Ticaret’in onaylı haber, duyuru, kurumsal doküman ve katalogları yayımlandığında medya merkezinde yer alır.', 'Find corporate news, announcements, documents and catalogues from Kayabaş Makina Foreign Trade as they are published.'],
  },
  contact: {
    title: ['Kurumsal İletişim ve Mesaj Formu', 'Corporate Contact and Enquiry Form'],
    description: ['Ürün, tedarik veya uluslararası ticaret konusundaki ihtiyacınızı kurumsal iletişim formunda açıklayın.', 'Use the corporate enquiry form to outline your product, sourcing or international trade requirements.'],
  },
  quote: {
    title: ['B2B Teklif Talebi ve PDF Özeti', 'B2B Quote Request and PDF Summary'],
    description: ['Firma bilgilerinizi, talep türünü ve teslimat detaylarını dört adımda girin. Teklif taslağınızın özetini PDF olarak indirin.', 'Enter company information, request type and delivery details in four steps, then download the quote summary as a PDF.'],
  },
} satisfies Record<PageId, SearchCopy>;
