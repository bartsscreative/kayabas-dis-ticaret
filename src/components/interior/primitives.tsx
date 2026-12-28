import type { ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { SiteLink } from '@/components/site-link';
import { ScenePicture, type SceneImage } from '@/components/home/scene-picture';
import type { Locale } from '@/i18n/locales';
import { pagePath, type PageId } from '@/i18n/routes';

export function InteriorLink({ locale, page, children, gold = false }: { locale: Locale; page: PageId; children: ReactNode; gold?: boolean }) {
  return <SiteLink className={gold ? 'outline-link outline-link--gold' : 'outline-link'} href={pagePath(locale, page)}>{children}<Icon name="arrow" /></SiteLink>;
}

export function InteriorHero({ name, title, intro, image, children, composition = 'edge' }: {
  name: string; title: string; intro: string; image?: SceneImage; children?: ReactNode;
  composition?: 'edge' | 'centre' | 'split';
}) {
  return (
    <section className={'inner-hero inner-hero--' + composition} data-inner-scene>
      {image && <div className="inner-hero-art"><div data-inner-camera><ScenePicture image={image} priority /></div></div>}
      <div className="shell inner-hero-content">
        <p className="inner-eyebrow">{name}</p>
        <h1>{title}</h1>
        <p className="inner-intro">{intro}</p>
        {children && <div className="inner-actions">{children}</div>}
      </div>
    </section>
  );
}

export function InnerPhoto({ image }: { image: SceneImage }) {
  return <div className="inner-photo"><ScenePicture image={image} /></div>;
}
