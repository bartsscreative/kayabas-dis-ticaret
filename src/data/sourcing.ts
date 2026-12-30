import type { Translation } from '@/i18n/interior';

export const sourcingSteps: readonly { title: Translation; detail: Translation }[] = [
  { title: ['Pazar araştırması', 'Market research'], detail: ['Hedef pazarın talebi ve ürün gereklilikleri değerlendirilir.', 'Assess demand and product requirements in the target market.'] },
  { title: ['Üretici seçimi', 'Manufacturer selection'], detail: ['Kapasite, uzmanlık ve üretim koşulları karşılaştırılır.', 'Compare capacity, expertise and production conditions.'] },
  { title: ['Ürün araştırması', 'Product research'], detail: ['Teknik özellikler, numuneler ve uygunluk incelenir.', 'Review specifications, samples and product compliance.'] },
  { title: ['Ticari müzakere', 'Commercial negotiation'], detail: ['Fiyat, ödeme koşulları ve sorumluluklar görüşülür.', 'Discuss pricing, payment terms and responsibilities.'] },
  { title: ['Satın alma', 'Procurement'], detail: ['Sipariş kapsamı ve takvimi belgelenir.', 'Document the order scope and schedule.'] },
  { title: ['Kalite kontrol', 'Quality control'], detail: ['Mutabık kalınan ölçütlere göre ürün uygunluğu değerlendirilir.', 'Check product conformity against agreed criteria.'] },
  { title: ['Ticari operasyon koordinasyonu', 'Trade operations coordination'], detail: ['Belgeler, teslim koşulları ve operasyonel takip eşgüdümlenir.', 'Coordinate documents, delivery terms and operational follow-up.'] },
];
