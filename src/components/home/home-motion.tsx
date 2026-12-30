'use client';

import { useEffect } from 'react';

export function HomeMotion() {
  useEffect(() => {
    const page = document.querySelector('.home');
    if (!page) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup: (() => void) | undefined;
    let revision = 0;

    async function mount() {
      const current = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (preference.matches || !page) return;

      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
      ]);
      if (current !== revision) return;

      gsap.registerPlugin(ScrollTrigger);
      const canSmooth = window.matchMedia('(pointer: fine)').matches;
      const lenis = canSmooth ? new Lenis({ anchors: true, smoothWheel: true }) : undefined;
      const advance = (time: number) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(advance);
      }

      const animations = gsap.context(() => {
        gsap.from('[data-hero] [data-title-line]', {
          yPercent: 105, duration: 0.8, stagger: 0.11, ease: 'power3.out', clearProps: 'transform',
        });
        gsap.fromTo('[data-hero-art]', { scale: 0.96 }, {
          scale: 1.05, ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: 0.45 },
        });

        gsap.utils.toArray<HTMLElement>('.home-section [data-reveal], .operations-scene [data-reveal]').forEach((element) => {
          gsap.fromTo(element, { y: 18 }, {
            y: 0, ease: 'none',
            scrollTrigger: { trigger: element, start: 'top 98%', end: 'top 74%', scrub: 0.35 },
          });
        });
      }, page);

      cleanup = () => {
        gsap.ticker.remove(advance);
        lenis?.destroy();
        animations.revert();
      };
      void document.fonts.ready.then(() => { if (current === revision) ScrollTrigger.refresh(); });
    }

    const refresh = () => { void mount().catch(() => {}); };
    refresh();
    preference.addEventListener('change', refresh);
    return () => {
      revision += 1;
      preference.removeEventListener('change', refresh);
      cleanup?.();
    };
  }, []);

  return null;
}
