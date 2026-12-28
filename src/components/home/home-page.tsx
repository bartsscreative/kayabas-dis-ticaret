import type { ReactNode } from 'react';
import { homeCopy, type Chapter } from '@/i18n/home';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pagePath, type PageId } from '@/i18n/routes';
import { Icon } from '../icons';
import { SiteLink } from '../site-link';
import { GlobePanel } from './globe-panel';
import { HomeMotion } from './home-motion';
import { ScenePicture, sceneImages, type SceneImage } from './scene-picture';
import './home.css';

const transport = [sceneImages.hero, sceneImages.air, sceneImages.land, sceneImages.warehouse];

function ChapterHeading({ chapter, id, hero = false, italic = hero }: { chapter: Chapter; id: string; hero?: boolean; italic?: boolean }) {
  const Heading = hero ? 'h1' : 'h2';
  const Accent = italic ? 'em' : 'span';
  return (
    <>
      <p className="scene-label" data-reveal>{chapter.label}</p>
      <Heading id={id} className="scene-title">
        <span className="title-mask"><span data-title-line>{chapter.title}</span></span>{' '}
        <span className="title-mask title-mask--accent"><Accent data-title-line>{chapter.accent}</Accent></span>
      </Heading>
      <p className="scene-intro" data-reveal>{chapter.body}</p>
    </>
  );
}

function PhotoScene({ locale, id, chapter, image, children }: { locale: Locale; id: string; chapter: Chapter; image: SceneImage; children: ReactNode }) {
  return (
    <section className={'photo-scene photo-scene--' + id} id={id} aria-labelledby={id + '-heading'} data-scene>
      <div className="scene-media" data-mask>
        <div className="scene-camera" data-camera><ScenePicture locale={locale} image={image} /></div>
      </div>
      <div className="scene-veil" data-veil aria-hidden="true" />
      <div className="shell photo-content">
        <div className="photo-copy">
          <ChapterHeading chapter={chapter} id={id + '-heading'} italic={id === 'contact'} />
          <div className="scene-actions" data-reveal>{children}</div>
        </div>
      </div>
    </section>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const nav = messages[locale].pages;
  const pageLink = (id: PageId, gold = false) => (
    <SiteLink className={gold ? 'outline-link outline-link--gold' : 'outline-link'} href={pagePath(locale, id)}>
      {nav[id]} <Icon name="arrow" />
    </SiteLink>
  );

  return (
    <main id="content" className="home" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-heading" data-scene data-hero>
        <div className="scene-media">
          <div className="scene-camera" data-camera>
            <div className="hero-plane" data-hero-plane><ScenePicture locale={locale} image={sceneImages.hero} priority /></div>
          </div>
        </div>
        <div className="hero-light" data-hero-light aria-hidden="true" />
        <div className="hero-dissolve" data-hero-dissolve aria-hidden="true" />
        <div className="shell hero-inner">
          <div className="hero-copy" data-hero-copy>
            <ChapterHeading chapter={copy.hero} id="hero-heading" hero />
            <div className="scene-actions" data-reveal>
              <a className="outline-link outline-link--gold" href="#global-network">{copy.explore} <Icon name="arrow" /></a>
              {pageLink('quote')}
            </div>
          </div>
          <div className="hero-horizon" data-hero-horizon>
            <a className="next-scene" href="#global-network"><Icon name="down" /> {copy.next}</a>
            <span className="horizon-line" aria-hidden="true" />
            <span className="horizon-label"><Icon name="globe" /> {copy.network.label}</span>
          </div>
        </div>
      </section>

      <section className="network-scene" id="global-network" aria-labelledby="network-heading" data-scene>
        <div className="shell network-inner">
          <div className="network-copy">
            <ChapterHeading chapter={copy.network} id="network-heading" />
            <div className="scene-actions" data-reveal>{pageLink('network')}</div>
          </div>
          <GlobePanel copy={copy.globe} fallback={<ScenePicture locale={locale} image={sceneImages.earth} />} />
        </div>
      </section>

      <PhotoScene locale={locale} id="trade" chapter={copy.trade} image={sceneImages.port}>{pageLink('trade', true)}</PhotoScene>
      <PhotoScene locale={locale} id="industry" chapter={copy.industry} image={sceneImages.industry}>{pageLink('products', true)}</PhotoScene>

      <section className="logistics-scene" id="logistics" aria-labelledby="logistics-heading" data-scene>
        <div className="logistics-stage" data-logistics>
          <div className="shell logistics-heading">
            <div><ChapterHeading chapter={copy.logistics} id="logistics-heading" /></div>
            <div className="logistics-tools">
              <div className="logistics-progress">
                <span data-slide-number aria-hidden="true">01</span>
                <progress data-track-progress max={4} value={1} aria-label={locale === 'tr' ? 'Lojistik sahnelerinde ilerleme' : 'Logistics chapter progress'} />
                <span aria-hidden="true">04</span>
              </div>
              <div className="scene-actions" data-reveal>{pageLink('logistics')}</div>
            </div>
          </div>
          <div className="logistics-window">
            <ol className="logistics-track" data-track>
              {transport.map((image, index) => (
                <li className="transport-panel" key={image.file}>
                  <ScenePicture locale={locale} image={image} />
                  <div className="transport-caption">
                    <span aria-hidden="true">0{index + 1}</span>
                    <h3>{copy.modes[index]}</h3>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <PhotoScene locale={locale} id="partnership" chapter={copy.partnership} image={sceneImages.partnership}>
        {pageLink('partnership', true)}{pageLink('quote')}
      </PhotoScene>
      <PhotoScene locale={locale} id="contact" chapter={copy.contact} image={sceneImages.contact}>
        {pageLink('quote', true)}{pageLink('contact')}
      </PhotoScene>
      <HomeMotion />
    </main>
  );
}
