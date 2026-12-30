import { publicPath } from '@/config/public-path';
import { continentalMedia, type ContinentalImageId } from '@/data/continental-media';
import type { Locale } from '@/i18n/locales';

export type SceneImage = ContinentalImageId;

export function ScenePicture({ locale, image, priority = false, decorative = false }: {
  locale: Locale; image: SceneImage; priority?: boolean; decorative?: boolean;
}) {
  const photo = continentalMedia[image];
  if (photo.approvedFile) {
    return (
      <picture className="scene-picture">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={publicPath(`/media/continental/${photo.approvedFile}`)} alt={decorative ? '' : photo.alt[locale]}
          loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
      </picture>
    );
  }

  return (
    <div className={'scene-picture media-placeholder media-placeholder--' + photo.treatment} aria-hidden="true">
      <div className="placeholder-forms"><i /><i /><i /></div>
    </div>
  );
}
