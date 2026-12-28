import { GlobePanel } from '@/components/home/globe-panel';
import { ScenePicture, sceneImages } from '@/components/home/scene-picture';
import { homeCopy } from '@/i18n/home';
import { headings, logisticsModes, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { ApprovedServices, InteriorLink } from './primitives';

const transports = [sceneImages.hero, sceneImages.air, sceneImages.land, sceneImages.warehouse];

export function NetworkPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  return (
    <>
      <section className="network-view" data-network-dolly>
        <div className="shell network-view-layout">
          <div className="network-view-heading">
            <p className="inner-eyebrow">{nav.network}</p>
            <h1>{t(headings.network)}</h1>
            <p className="inner-intro">{t(['Dünya küresini döndürün, gece ışıklarını ve temsili rota katmanını keşfedin.', 'Rotate the globe and explore the night lights and illustrative route layer.'])}</p>
          </div>
          <GlobePanel copy={homeCopy[locale].globe} fallback={<ScenePicture locale={locale} image={sceneImages.earth} priority />} />
        </div>
      </section>
      <section className="shell network-notes inner-section" data-inner-reveal>
        <div><p className="inner-eyebrow">{t(['Harita okuması', 'Reading the map'])}</p><h2>{t(['Coğrafya ve rotalar.', 'Geography and routes.'])}</h2></div>
        <div><p>{t(['Gece ışıkları uydu dokularından gelir. Altın yaylar rota görselleştirmesi için kullanılan temsili örneklerdir. Firma faaliyetlerini, ülkeleri veya teslimat kayıtlarını göstermez.', 'Night lights come from satellite textures. The gold arcs are illustrative examples for route visualisation. They do not show company operations, markets or delivery records.'])}</p>
        <div className="inner-actions"><InteriorLink locale={locale} page="trade">{nav.trade}</InteriorLink></div></div>
      </section>
    </>
  );
}

export function LogisticsPage({ locale }: { locale: Locale }) {
  const t = (copy: Translation) => local(locale, copy);
  const nav = messages[locale].pages;
  return (
    <>
      <section className="transport-story" data-transport-story aria-label={nav.logistics}>
        <div className="transport-viewport">
          <div className="transport-reel" data-transport-reel>
            {logisticsModes.map(({label, description}, index) => (
              <section className="transport-frame" key={label[0]} aria-labelledby={'transport-title-' + index}>
                <ScenePicture locale={locale} image={transports[index]} priority={index === 0} />
                <div className="shell transport-frame-content">
                  {index === 0 && <div className="transport-intro"><p className="inner-eyebrow">{nav.logistics}</p><h1>{t(headings.logistics)}</h1></div>}
                  <p className="inner-eyebrow">{t(['Sahne', 'Chapter'])} 0{index+1} / 04</p>
                  <h2 id={'transport-title-' + index}>{t(label)}</h2>
                  <p className="inner-intro">{t(description)}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="shell transport-status">
          <span data-transport-number aria-hidden="true">01</span>
          <progress data-transport-progress max={4} value={1} aria-label={t(['Lojistik sahnelerinde ilerleme', 'Logistics chapter progress'])} />
          <span aria-hidden="true">04</span>
        </div>
      </section>
      <div className="shell inner-section inner-handoff">
        <h2>{t(['Yükünüz için birlikte plan yapalım.', 'Let’s plan your shipment.'])}</h2>
        <InteriorLink locale={locale} page="quote" gold>{nav.quote}</InteriorLink>
      </div>
      <ApprovedServices locale={locale} page="logistics" />
    </>
  );
}
