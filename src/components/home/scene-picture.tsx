import { publicPath } from '@/config/public-path';
import { local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';

export type SceneImage = {
  file: string;
  position?: string;
  mobile?: boolean;
  alt: Translation;
};

export const sceneImages = {
  hero: { file: '01-hero-cargo-ship', position: '68% 50%', mobile: true, alt: ['Gün batımında açık denizde ilerleyen konteyner gemisi', 'Container ship sailing on open water at sunset'] },
  earth: { file: '02-global-earth', position: '76% 50%', alt: ['Gece ışıklarıyla Dünya ve temsili ticaret rotaları', 'Earth at night with illuminated cities and illustrative trade routes'] },
  port: { file: '03-container-port', position: '60% 52%', alt: ['Konteyner terminalinde vinçler ve yük gemisi', 'Cranes and a cargo vessel at a container terminal'] },
  industry: { file: '04-industrial-production', position: '48% 50%', alt: ['Üretim hattında metal işleyen endüstriyel makine', 'Industrial machinery working metal on a production line'] },
  air: { file: '05-air-cargo', position: '63% 55%', alt: ['Pist kenarında yükleme ekipmanlarının yanındaki kargo uçağı', 'Cargo aircraft beside loading equipment on the apron'] },
  land: { file: '06-land-logistics', position: '68% 55%', alt: ['Gün batımında karayolunda ilerleyen yük kamyonu', 'Freight truck travelling by road at sunset'] },
  warehouse: { file: '07-warehouse', position: '70% 54%', alt: ['Yük raflarının sıralandığı bir depo koridoru', 'Warehouse aisle lined with storage racks'] },
  partnership: { file: '08-business-partnership', position: '49% 55%', alt: ['Dünya haritası önünde el sıkışan iki kişi', 'Two people shaking hands in front of a world map'] },
  contact: { file: '09-contact', position: '66% 49%', alt: ['Akşam ışığında bir ofis ortamı', 'An office interior in the evening light'] },
} satisfies Record<string, SceneImage>;

export function ScenePicture({ image, locale, priority = false, decorative = false }: {
  image: SceneImage; locale: Locale; priority?: boolean; decorative?: boolean;
}) {
  const base = publicPath(`/media/scenes/${image.file}`);
  return (
    <picture className="scene-picture">
      {image.mobile && (
        <>
          <source media="(max-width: 640px)" type="image/avif" srcSet={base + '-930.avif'} />
          <source media="(max-width: 640px)" type="image/webp" srcSet={base + '-930.webp'} />
        </>
      )}
      <source type="image/avif" srcSet={base + '.avif'} />
      {/* These offline-encoded art-direction assets need no request-time conversion. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={base + '.webp'}
        alt={decorative ? '' : local(locale, image.alt)}
        style={{ objectPosition: image.position }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
