import type { Locale } from './locales';

export type Chapter = { label: string; title: string; accent: string; body: string };
export type GlobeCopy = {
  label: string; focus: string; help: string; marker: string; explanation: string;
  zoomIn: string; zoomOut: string; reset: string; rotateLeft: string; rotateRight: string; source: string;
};

type HomeCopy = Record<'hero' | 'trade' | 'industry' | 'network' | 'sourcing' | 'partnership' | 'operations' | 'contact', Chapter> & {
  explore: string; next: string; globe: GlobeCopy;
};

export const homeCopy = {
  tr: {
    hero: { label: 'İthalat & ihracat', title: 'Pazarları birleştiriyoruz.', accent: 'Değer yaratıyoruz.', body: 'Ürünleri, tedarikçileri ve ticari iş ortaklarını uluslararası pazarlar etrafında buluşturuyoruz.' },
    trade: { label: 'Uluslararası ticaret', title: 'Doğru ürün.', accent: 'Doğru pazar.', body: 'Ürün araştırmasından satın almaya uzanan bir ticari yaklaşım. Ürün gereksinimlerini hedef pazar, tedarik seçenekleri ve ticari koşullarla birlikte değerlendiriyoruz.' },
    industry: { label: 'Sektörler ve ürün portföyü', title: 'Ürün portföyü.', accent: '', body: 'Aşağıdaki kategoriler portföy önizlemesi için önerilmiştir. Firma onayı bekleniyor.' },
    network: { label: 'Küresel pazarlar', title: 'Ticaretin', accent: 'coğrafyası.', body: 'Türkiye merkezli etkileşimli kürede pazarların coğrafyasını keşfedin.' },
    sourcing: { label: 'Stratejik tedarik', title: 'Araştırmadan', accent: 'satın almaya.', body: 'Önerilen süreç modelinin firma tarafından doğrulanması bekleniyor.' },
    partnership: { label: 'İş ortaklığı', title: 'Ortak hedefler.', accent: 'Kalıcı değer.', body: 'Tedarikçiler, distribütörler ve uluslararası ticari iş ortaklarıyla birlikte çalışmanın yollarını görüşelim.' },
    operations: { label: 'Ticari operasyonlar', title: 'Ticareti destekleyen koordinasyon.', accent: '', body: 'Belgelendirme, teslim koşulları, depolama ve taşıma seçenekleri ticari talebin gereksinimlerine göre değerlendirilir.' },
    contact: { label: 'İletişim', title: 'Yeni pazarlar.', accent: 'Yeni fırsatlar.', body: 'Ürün, hedef pazar veya iş birliği önerinizi paylaşın.' },
    explore: 'Ticaret yaklaşımımız', next: 'Uluslararası ticarete geç',
    globe: {
      label: 'Etkileşimli dünya küresi', focus: 'Başlangıç görünümü · Türkiye',
      help: 'Döndürmek için yatay sürükleyin veya okları kullanın.',
      marker: 'Türkiye işareti', explanation: 'Küre coğrafi referans içindir. Ticari bağlantılar için doğrulanmış ülke verisi bekleniyor.',
      zoomIn: 'Yakınlaştır', zoomOut: 'Uzaklaştır', reset: 'Türkiye görünümüne dön',
      rotateLeft: 'Sola döndür', rotateRight: 'Sağa döndür', source: 'Dünya dokusu · NASA Earth Observatory',
    },
  },
  en: {
    hero: { label: 'Import & export', title: 'Connecting markets.', accent: 'Creating value.', body: 'We bring products, suppliers and business partners together across international markets.' },
    trade: { label: 'International trade', title: 'The right product.', accent: 'The right market.', body: 'From product research to procurement, we consider product requirements alongside the target market, sourcing options and commercial terms.' },
    industry: { label: 'Industries and products', title: 'Product portfolio.', accent: '', body: 'These proposed portfolio categories are awaiting company approval.' },
    network: { label: 'Global markets', title: 'The geography', accent: 'of trade.', body: 'Explore the geography of global markets on an interactive globe centred on Türkiye.' },
    sourcing: { label: 'Strategic sourcing', title: 'From research', accent: 'to procurement.', body: 'This proposed process is awaiting company validation.' },
    partnership: { label: 'Business partnerships', title: 'Shared goals.', accent: 'Lasting value.', body: 'Let’s discuss opportunities for suppliers, distributors and international trade partners to work together.' },
    operations: { label: 'Trade operations', title: 'Coordination that supports trade.', accent: '', body: 'Documentation, delivery terms, storage and transport options are assessed against the needs of each commercial inquiry.' },
    contact: { label: 'Contact', title: 'New markets.', accent: 'New opportunities.', body: 'Tell us about your product, target market or partnership proposal.' },
    explore: 'Our approach to trade', next: 'Go to international trade',
    globe: {
      label: 'Interactive globe', focus: 'Initial view · Türkiye',
      help: 'Drag horizontally or use the arrows to rotate.',
      marker: 'Türkiye marker', explanation: 'The globe provides geographic context. Trade links are awaiting verified country data.',
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Reset view to Türkiye',
      rotateLeft: 'Rotate left', rotateRight: 'Rotate right', source: 'Earth texture · NASA Earth Observatory',
    },
  },
} satisfies Record<Locale, HomeCopy>;
