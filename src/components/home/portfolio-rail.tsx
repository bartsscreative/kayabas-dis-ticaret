'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolioLabels, previewCategories } from '@/data/continental-media';
import type { Locale } from '@/i18n/locales';
import { Icon } from '../icons';
import { ScenePicture } from './scene-picture';

export function PortfolioRail({ locale }: { locale: Locale }) {
  const rail = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const previous = locale === 'tr' ? 'Önceki kategori' : 'Previous category';
  const next = locale === 'tr' ? 'Sonraki kategori' : 'Next category';

  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    function sync() {
      if (!track) return;
      const start = track.getBoundingClientRect().left;
      const distances = Array.from(track.children, (item) => Math.abs(item.getBoundingClientRect().left - start));
      setActive(distances.indexOf(Math.min(...distances)));
    }
    track.addEventListener('scroll', sync, { passive: true });
    const resize = new ResizeObserver(sync);
    resize.observe(track);
    return () => {
      track.removeEventListener('scroll', sync);
      resize.disconnect();
    };
  }, []);

  function goTo(index: number) {
    const track = rail.current;
    const item = track?.children[index];
    if (!track || !item) return;
    const left = track.scrollLeft + item.getBoundingClientRect().left - track.getBoundingClientRect().left;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left, behavior: reduce ? 'instant' : 'smooth' });
  }

  return (
    <div className="portfolio-rail">
      <div className="portfolio-toolbar">
        <span className="rail-count" aria-live="polite">{String(active + 1).padStart(2, '0')} / 0{previewCategories.length}</span>
        <button type="button" aria-label={previous} aria-controls="portfolio-track" disabled={active === 0} onClick={() => goTo(active - 1)}><Icon name="left" /></button>
        <button type="button" aria-label={next} aria-controls="portfolio-track" disabled={active === previewCategories.length - 1} onClick={() => goTo(active + 1)}><Icon name="right" /></button>
      </div>
      <ol ref={rail} id="portfolio-track" className="portfolio-track" data-lenis-prevent-horizontal tabIndex={0}
        aria-label={locale === 'tr' ? 'Önerilen ürün kategorileri' : 'Proposed product categories'}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          goTo(active + (event.key === 'ArrowRight' ? 1 : -1));
        }}>
        {previewCategories.map((image) => (
          <li key={image}>
            <div className="portfolio-image"><ScenePicture locale={locale} image={image} sizes="(max-width: 105rem) 56vw, 1040px" mobileSize="77vw" /></div>
            <h3>{portfolioLabels[image][locale]}</h3>
          </li>
        ))}
      </ol>
      <div className="portfolio-categories">
        {previewCategories.map((image, index) => (
          <button type="button" key={image} aria-current={index === active ? 'true' : undefined}
            aria-controls="portfolio-track" onClick={() => goTo(index)}>{portfolioLabels[image][locale]}</button>
        ))}
      </div>
    </div>
  );
}
