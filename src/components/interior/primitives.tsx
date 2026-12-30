import type { ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { SiteLink } from '@/components/site-link';
import { ScenePicture, type SceneImage } from '@/components/home/scene-picture';
import type { Locale } from '@/i18n/locales';
import { pagePath, type PageId } from '@/i18n/routes';
import { company, type CompanyService } from '@/data/company';
import { local } from '@/i18n/interior';

export function InteriorLink({ locale, page, children, primary = false }: { locale: Locale; page: PageId; children: ReactNode; primary?: boolean }) {
  return <SiteLink className={primary ? 'outline-link outline-link--accent' : 'outline-link'} href={pagePath(locale, page)}>{children}<Icon name="arrow" /></SiteLink>;
}

export function InteriorHero({ locale, name, title, intro, image, children, composition = 'edge' }: {
  locale: Locale; name: string; title: string; intro: string; image?: SceneImage; children?: ReactNode;
  composition?: 'edge' | 'centre' | 'split';
}) {
  return (
    <section className={'shell continental-grid inner-hero inner-hero--' + composition} data-inner-scene>
      <div className="inner-hero-content">
        <p className="inner-eyebrow">{name}</p>
        <h1>{title}</h1>
        <p className="inner-intro">{intro}</p>
        {children && <div className="inner-actions">{children}</div>}
      </div>
      {image && <div className="inner-hero-art"><div data-inner-camera><ScenePicture locale={locale} image={image} priority sizes="(max-width: 105rem) 39vw, 720px" /></div></div>}
    </section>
  );
}

export function InnerPhoto({ locale, image, decorative = false }: { locale: Locale; image: SceneImage; decorative?: boolean }) {
  return <div className="inner-photo"><ScenePicture locale={locale} image={image} decorative={decorative} /></div>;
}

export function ApprovedServices({ locale, page }: { locale: Locale; page: CompanyService['page'] }) {
  const services = company.services.filter((service) => service.page === page);
  if (!services.length) return null;
  return (
    <div className="shell inner-section trade-columns">
      {services.map(({ id, name, description }) => <section key={id} id={'service-' + id}>
        <h2>{local(locale, name)}</h2>
        <p>{local(locale, description)}</p>
      </section>)}
    </div>
  );
}
