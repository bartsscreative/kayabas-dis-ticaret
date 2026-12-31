import { homeCopy, type Chapter } from '@/i18n/home';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pagePath, type PageId } from '@/i18n/routes';
import { Icon } from '../icons';
import { SiteLink } from '../site-link';
import { GlobePanel } from './globe-panel';
import { HomeMotion } from './home-motion';
import { PortfolioRail } from './portfolio-rail';
import { ScenePicture } from './scene-picture';
import { SourcingProcess } from './sourcing-process';
import './home.css';

function ChapterHeading({ chapter, id, hero = false }: { chapter: Chapter; id: string; hero?: boolean }) {
  const Heading = hero ? 'h1' : 'h2';
  return (
    <>
      <p className="scene-label">{chapter.label}</p>
      <Heading id={id} className="scene-title" data-chapter-title>
        <span className="title-mask"><span data-title-line>{chapter.title}</span></span>
        {chapter.accent && <> <span className="title-mask title-mask--accent"><span data-title-line>{chapter.accent}</span></span></>}
      </Heading>
      <p className="scene-intro" data-reveal>{chapter.body}</p>
    </>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const nav = messages[locale].pages;
  const pageLink = (id: PageId, primary = false) => (
    <SiteLink className={primary ? 'outline-link outline-link--accent' : 'outline-link'} href={pagePath(locale, id)}>
      {nav[id]} <Icon name="arrow" />
    </SiteLink>
  );

  return (
    <main id="content" className="home" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-heading" data-hero>
        <div className="shell continental-grid hero-inner">
          <div className="hero-copy">
            <ChapterHeading chapter={copy.hero} id="hero-heading" hero />
            <div className="scene-actions" data-reveal>
              <a className="outline-link outline-link--accent" href="#trade">{copy.explore} <Icon name="arrow" /></a>
              {pageLink('quote')}
            </div>
          </div>
          <div className="hero-art" data-hero-art>
            <ScenePicture locale={locale} image="hero" priority wide={1200} sizes="55vw" mobileSize="100vw" />
          </div>
          <div className="hero-horizon">
            <a className="next-scene" href="#trade" aria-label={copy.next}><Icon name="down" /> <span>{copy.next}</span></a>
          </div>
        </div>
      </section>

      <section className="photo-scene trade-scene" data-photo-scene id="trade" aria-labelledby="trade-heading">
        <div className="photo-stage" data-photo-window><ScenePicture locale={locale} image="commerce" wide={1920} sizes="100vw" mobileSize="100vw" /></div>
        <div className="shell continental-grid photo-inner">
          <div className="editorial-copy">
            <ChapterHeading chapter={copy.trade} id="trade-heading" />
            <div className="scene-actions" data-reveal>{pageLink('trade')}</div>
          </div>
        </div>
      </section>

      <section className="home-section portfolio-scene" id="industry" aria-labelledby="industry-heading">
        <div className="shell">
          <div className="continental-grid portfolio-heading">
            <div><ChapterHeading chapter={copy.industry} id="industry-heading" /></div>
            <div className="scene-actions">{pageLink('products')}{pageLink('sectors')}</div>
          </div>
          <PortfolioRail locale={locale} />
        </div>
      </section>

      <section className="home-section network-scene dark-surface" id="global-network" aria-labelledby="network-heading">
        <div className="shell continental-grid network-inner">
          <div className="network-copy">
            <ChapterHeading chapter={copy.network} id="network-heading" />
            <div className="scene-actions" data-reveal>{pageLink('network')}</div>
          </div>
          <GlobePanel copy={copy.globe} />
        </div>
      </section>

      <section className="home-section sourcing-scene" id="sourcing" aria-labelledby="sourcing-heading">
        <div className="shell continental-grid">
          <div className="sourcing-copy">
            <ChapterHeading chapter={copy.sourcing} id="sourcing-heading" />
            <div className="scene-actions">{pageLink('logistics')}</div>
          </div>
          <div className="sourcing-art" data-photo-window><ScenePicture locale={locale} image="sourcing" sizes="55vw" /></div>
          <SourcingProcess locale={locale} />
        </div>
      </section>

      <section className="photo-scene partnership-scene dark-surface" data-photo-scene id="partnership" aria-labelledby="partnership-heading">
        <div className="photo-stage" data-photo-window><ScenePicture locale={locale} image="partnership" wide={1920} sizes="100vw" mobileSize="100vw" /></div>
        <div className="shell continental-grid photo-inner">
          <div className="editorial-copy">
            <ChapterHeading chapter={copy.partnership} id="partnership-heading" />
            <div className="scene-actions" data-reveal>{pageLink('partnership', true)}</div>
          </div>
        </div>
      </section>

      <section className="operations-scene" id="logistics" aria-labelledby="operations-heading">
        <div className="shell continental-grid">
          <div className="operations-copy"><ChapterHeading chapter={copy.operations} id="operations-heading" /></div>
          <div className="operations-art" data-reveal><ScenePicture locale={locale} image="operations" sizes="(max-width: 105rem) 28vw, 480px" /></div>
        </div>
      </section>

      <section className="home-section contact-scene dark-surface" id="contact" aria-labelledby="contact-heading">
        <div className="shell continental-grid">
          <div className="contact-copy">
            <ChapterHeading chapter={copy.contact} id="contact-heading" />
            <div className="scene-actions" data-reveal>{pageLink('quote', true)}{pageLink('contact')}</div>
          </div>
          <div className="contact-art" data-photo-window><ScenePicture locale={locale} image="contact" sizes="(max-width: 105rem) 49vw, 820px" /></div>
        </div>
      </section>
      <HomeMotion />
    </main>
  );
}
