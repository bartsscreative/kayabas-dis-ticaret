import { publicPath } from '@/config/public-path';

export type SceneImage = {
  file: string;
  position?: string;
  mobile?: boolean;
};

export const sceneImages = {
  hero: { file: '01-hero-cargo-ship', position: '68% 50%', mobile: true },
  earth: { file: '02-global-earth', position: '76% 50%' },
  port: { file: '03-container-port', position: '60% 52%' },
  industry: { file: '04-industrial-production', position: '48% 50%' },
  air: { file: '05-air-cargo', position: '63% 55%' },
  land: { file: '06-land-logistics', position: '68% 55%' },
  warehouse: { file: '07-warehouse', position: '70% 54%' },
  partnership: { file: '08-business-partnership', position: '49% 55%' },
  contact: { file: '09-contact', position: '66% 49%' },
} satisfies Record<string, SceneImage>;

export function ScenePicture({ image, priority = false }: { image: SceneImage; priority?: boolean }) {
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
        alt=""
        style={{ objectPosition: image.position }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
