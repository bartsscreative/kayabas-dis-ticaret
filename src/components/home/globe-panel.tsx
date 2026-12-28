'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { GlobeCopy } from '@/i18n/home';
import { Icon } from '../icons';
import { SiteLink } from '../site-link';
import type { GlobeController } from './globe-renderer';

export function GlobePanel({ copy, fallback }: { copy: GlobeCopy; fallback: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controller = useRef<GlobeController | null>(null);
  const [ready, setReady] = useState(false);
  const [routes, setRoutes] = useState(true);

  useEffect(() => {
    const target = stage.current;
    const surface = canvas.current;
    if (!target || !surface) return;
    let disposed = false;
    let started = false;
    let visible = false;
    const syncVisibility = () => controller.current?.setVisible(visible && !document.hidden);

    async function load(element: HTMLCanvasElement) {
      try {
        const { createGlobe } = await import('./globe-renderer');
        if (disposed) return;
        const globe = await createGlobe(element, () => {
          if (!disposed) setReady(false);
        });
        if (disposed) {
          globe.dispose();
          return;
        }

        controller.current = globe;
        globe.setDolly(Number(target?.dataset.dolly ?? 0));
        syncVisibility();
        setReady(true);
      } catch {
        if (!disposed) setReady(false);
      }
    }

    const onVisibility = () => {
      syncVisibility();
      if (visible && !document.hidden && !started) {
        started = true;
        void load(surface);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.01;
      onVisibility();
    }, { threshold: 0.01 });
    observer.observe(target);
    document.addEventListener('visibilitychange', onVisibility);
    const onDolly = () => controller.current?.setDolly(Number(target.dataset.dolly ?? 0));
    target.addEventListener('globe-dolly', onDolly);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      target.removeEventListener('globe-dolly', onDolly);
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  return (
    <div className="globe-panel" data-ready={ready}>
      <div ref={stage} className="globe-stage" data-globe-stage role="group" aria-label={copy.label}>
        <div className="globe-fallback">{fallback}</div>
        <canvas ref={canvas} className="globe-canvas" aria-hidden="true" />
      </div>
      <div className="globe-caption">
        <div>
          <div className="globe-location"><Icon name="globe" /> {copy.focus}</div>
          {ready ? (
            <button type="button" className="route-toggle" aria-pressed={routes} aria-describedby="route-note" onClick={() => {
              controller.current?.setRoutes(!routes);
              setRoutes(!routes);
            }}>
              <span className="route-swatch" aria-hidden="true" /> {copy.routes}
            </button>
          ) : <span className="route-static"><span className="route-swatch" aria-hidden="true" /> {copy.routes}</span>}
          <p id="route-note">{copy.explanation}</p>
        </div>
        {ready && (
          <div>
            <div className="globe-controls">
              <button type="button" title={copy.rotateLeft} aria-label={copy.rotateLeft} onClick={() => controller.current?.rotate(-18)}><Icon name="left" /></button>
              <button type="button" title={copy.rotateRight} aria-label={copy.rotateRight} onClick={() => controller.current?.rotate(18)}><Icon name="right" /></button>
              <button type="button" title={copy.zoomIn} aria-label={copy.zoomIn} onClick={() => controller.current?.zoom(-0.36)}><Icon name="plus" /></button>
              <button type="button" title={copy.zoomOut} aria-label={copy.zoomOut} onClick={() => controller.current?.zoom(0.36)}><Icon name="minus" /></button>
              <button type="button" title={copy.reset} aria-label={copy.reset} onClick={() => controller.current?.reset()}><Icon name="reset" /></button>
            </div>
            <p className="globe-help">{copy.help}</p>
            <SiteLink href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/">{copy.source}</SiteLink>
          </div>
        )}
      </div>
    </div>
  );
}
