import { publicPath } from '@/config/public-path';
import { continentalMedia, continentalPhotoPath, continentalWidths, type ContinentalImageId } from '@/data/continental-media';
import type { Locale } from '@/i18n/locales';

export type SceneImage = ContinentalImageId;
const mobileMedia = '(max-width: 47rem)';

export function ScenePicture({ locale, image, priority = false, decorative = false, sizes = '48vw', mobileSize = '90vw' }: {
  locale: Locale; image: SceneImage; priority?: boolean; decorative?: boolean; sizes?: string; mobileSize?: string;
}) {
  const srcSet = (crop: 'mobile' | 'desktop', format: 'avif' | 'webp') =>
    continentalWidths[crop].map((width) => `${publicPath(continentalPhotoPath(image, crop, width, format))} ${width}w`).join(', ');

  return (
    <div className="scene-picture">
      <picture>
        <source media={mobileMedia} type="image/avif" srcSet={srcSet('mobile', 'avif')} sizes={mobileSize} />
        <source media={mobileMedia} type="image/webp" srcSet={srcSet('mobile', 'webp')} sizes={mobileSize} />
        <source type="image/avif" srcSet={srcSet('desktop', 'avif')} sizes={sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={publicPath(continentalPhotoPath(image, 'desktop', 640, 'webp'))}
          srcSet={srcSet('desktop', 'webp')} sizes={sizes} alt={decorative ? '' : continentalMedia[image].alt[locale]}
          loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
      </picture>
      <span className="scene-picture-note">{locale === 'tr' ? 'Temsili stok fotoğraf' : 'Illustrative stock photo'}</span>
    </div>
  );
}
