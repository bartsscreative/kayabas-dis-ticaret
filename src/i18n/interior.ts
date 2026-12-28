import type { Locale } from './locales';

export type Translation = readonly [turkish: string, english: string];
export const local = (locale: Locale, text: Translation) => text[locale === 'tr' ? 0 : 1];

export const headings = {
  company: ['Ticarete uzun vadeli bir bakış.', 'A long view of trade.'],
  sectors: ['Ticaretin farklı alanlarını keşfedin.', 'Explore the different sides of trade.'],
  products: ['Ürünleri keşfedin.', 'Explore the portfolio.'],
  trade: ['Sınırlar arasında ticaret.', 'Trade across borders.'],
  network: ['Dünyaya Türkiye’den bakış.', 'A view of the world from Türkiye.'],
  logistics: ['Tedarikten teslimata.', 'From sourcing to delivery.'],
  partnership: ['Birlikte çalışmanın yolları.', 'Ways to work together.'],
  media: ['Haberler, duyurular ve yayınlar.', 'News, announcements and publications.'],
  contact: ['Bir görüşme başlatalım.', 'Let’s start a conversation.'],
  quote: ['İhtiyacınızı birlikte netleştirelim.', 'Let’s define what you need.'],
} satisfies Record<string, Translation>;

export const logisticsModes = [
  {
    label: ['Deniz taşımacılığı', 'Sea freight'],
    description: ['Yük tipi, çıkış limanı ve teslim koşulları üzerinden deniz sevkiyatını planlayın.', 'Plan a sea shipment around cargo type, origin port and delivery terms.'],
  },
  {
    label: ['Hava taşımacılığı', 'Air freight'],
    description: ['Zaman hassasiyeti bulunan gönderiler için termin ve taşıma gereksinimlerini değerlendirin.', 'Assess lead times and handling needs for time-sensitive shipments.'],
  },
  {
    label: ['Kara taşımacılığı', 'Road freight'],
    description: ['Teslim noktası, araç gereksinimi ve yükleme aralığı üzerinden kara sevkiyatını tanımlayın.', 'Define a road shipment by delivery point, vehicle requirements and loading window.'],
  },
  {
    label: ['Depolama', 'Warehousing'],
    description: ['Stok süresi, elleçleme ve sevk ihtiyacını birlikte ele alın.', 'Consider storage duration, handling and dispatch together.'],
  },
] satisfies { label: Translation; description: Translation }[];

export const services = [
  { id: 'industrial', label: ['Endüstriyel tedarik', 'Industrial sourcing'] },
  { id: 'trade', label: ['İthalat veya ihracat', 'Import or export'] },
  { id: 'logistics', label: ['Tedarik ve lojistik', 'Supply and logistics'] },
  { id: 'other', label: ['Diğer ticari talepler', 'Other commercial requests'] },
] as const satisfies readonly { id: string; label: Translation }[];
