import type { Locale } from './locales';

export type Chapter = { label: string; title: string; accent: string; body: string };
export type GlobeCopy = {
  label: string; focus: string; help: string; routes: string; explanation: string;
  zoomIn: string; zoomOut: string; reset: string; rotateLeft: string; rotateRight: string; source: string;
};
type HomeCopy = Record<'hero' | 'network' | 'trade' | 'industry' | 'logistics' | 'partnership' | 'contact', Chapter> & {
  modes: readonly [string, string, string, string]; explore: string; next: string; globe: GlobeCopy;
};

export const homeCopy = {
  tr: {
    hero: { label: 'Uluslararası Ticaret', title: 'Sınırların', accent: 'Ötesinde.', body: 'Endüstriyel tedarikten ithalat ve ihracata, uluslararası ticareti her adımıyla keşfedin.' },
    network: { label: 'Global Ticaret Ağı', title: 'Ticarete küresel', accent: 'bir bakış.', body: 'Türkiye merkezli dünya görünümünde ticaretin coğrafyasını keşfedin.' },
    trade: { label: 'İthalat ve İhracat', title: 'Pazarlar arasında', accent: 'yeni yollar.', body: 'Uluslararası ticarette ürün, tedarik ve sevkiyat süreçlerini inceleyin.' },
    industry: { label: 'Endüstriyel Çözümler', title: 'Üretimin gücü,', accent: 'ticaretin ölçeği.', body: 'Endüstriyel ihtiyaçlar için ürün portföyünü ve tedarik başlıklarını inceleyin.' },
    logistics: { label: 'Tedarik ve Lojistik', title: 'Tedarikten', accent: 'teslimata.', body: 'Deniz, hava ve kara taşımacılığı ile depolama seçeneklerini keşfedin.' },
    partnership: { label: 'İş Ortaklığı', title: 'Ortak hedefler,', accent: 'yeni fırsatlar.', body: 'Tedarik, dağıtım veya dış ticaret alanında iş birliği olanaklarını görüşelim.' },
    contact: { label: 'İletişim', title: 'Bir sonraki adımı', accent: 'konuşalım.', body: 'Ürün, tedarik ve dış ticaret ihtiyaçlarınız için iletişime geçin.' },
    modes: ['Deniz taşımacılığı', 'Hava taşımacılığı', 'Kara taşımacılığı', 'Depolama'],
    explore: 'Global ağı keşfet', next: 'Sonraki bölüm',
    globe: {
      label: 'Dünya küresi', focus: 'Başlangıç görünümü · Türkiye',
      help: 'Döndürmek için sürükleyin. Yakınlaştırmak için kontrolleri veya Shift + tekerleği kullanın.',
      routes: 'Temsili rotalar', explanation: 'Altın yaylar temsili rota görselleştirmesidir.',
      zoomIn: 'Yakınlaştır', zoomOut: 'Uzaklaştır', reset: 'Türkiye görünümüne dön',
      rotateLeft: 'Sola döndür', rotateRight: 'Sağa döndür', source: 'Dünya dokuları · NASA Earth Observatory',
    },
  },
  en: {
    hero: { label: 'International Trade', title: 'Beyond', accent: 'Borders.', body: 'Explore international trade from industrial sourcing to the movement of goods across borders.' },
    network: { label: 'Global Trade Network', title: 'A world', accent: 'in motion.', body: 'Explore the geography of trade from a view centred on Türkiye.' },
    trade: { label: 'Import and Export', title: 'New routes', accent: 'between markets.', body: 'Explore how products, sourcing and shipping come together in international trade.' },
    industry: { label: 'Industrial Solutions', title: 'Built for industry,', accent: 'ready for trade.', body: 'Explore the product portfolio and sourcing topics for industrial needs.' },
    logistics: { label: 'Supply and Logistics', title: 'From sourcing', accent: 'to delivery.', body: 'Explore sea, air and road transport alongside warehousing.' },
    partnership: { label: 'Partnership', title: 'Shared goals,', accent: 'new opportunities.', body: 'Let’s discuss opportunities to work together in sourcing, distribution or international trade.' },
    contact: { label: 'Contact', title: 'Let’s talk about', accent: 'what’s next.', body: 'Get in touch about your product, sourcing and international trade needs.' },
    modes: ['Sea freight', 'Air freight', 'Road freight', 'Warehousing'],
    explore: 'Explore the global network', next: 'Next chapter',
    globe: {
      label: 'Globe', focus: 'Initial view · Türkiye',
      help: 'Drag to rotate. Zoom with the controls or Shift + scroll.',
      routes: 'Illustrative routes', explanation: 'Gold arcs illustrate sample routes.',
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Reset view to Türkiye',
      rotateLeft: 'Rotate left', rotateRight: 'Rotate right', source: 'Earth textures · NASA Earth Observatory',
    },
  },
} satisfies Record<Locale, HomeCopy>;
