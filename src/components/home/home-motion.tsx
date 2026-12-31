'use client';

import { useEffect } from 'react';

export function HomeMotion() {
  useEffect(() => {
    const page = document.querySelector('.home');
    if (!page) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 48rem)');
    let cleanup: (() => void) | undefined;
    let revision = 0;

    async function mount() {
      const current = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (preference.matches || !page) return;

      const canSmooth = window.matchMedia('(pointer: fine)').matches;
      const [{ gsap }, { ScrollTrigger }, lenisModule] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), canSmooth ? import('lenis') : undefined,
      ]);
      if (current !== revision) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = lenisModule ? new lenisModule.default({ anchors: true, smoothWheel: true }) : undefined;
      const advance = (time: number) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(advance);
      }

      const animations = gsap.context(() => {
        const hero = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.out' } });
        hero.from('[data-hero] [data-title-line]', { yPercent: 105, stagger: 0.12, clearProps: 'transform' }, 0);
        hero.fromTo('[data-hero-art] .scene-picture', { clipPath: 'inset(0 0 0 13%)' }, {
          clipPath: 'inset(0 0 0 0)', clearProps: 'clipPath',
        }, 0);

        gsap.fromTo('[data-hero-art]', { scale: 1 }, {
          scale: 1.025, ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: 0.45 },
        });
        if (wide.matches) gsap.to('[data-hero-art] img', {
          scale: 1.12, yPercent: 3, ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: 0.55 },
        });

        gsap.utils.toArray<HTMLElement>('[data-photo-window]').forEach((frame) => {
          const immersive = frame.closest('[data-photo-scene]');
          if (!wide.matches && !immersive) return;
          const scene = immersive ?? frame;
          const image = frame.querySelector('img');
          if (!image) return;

          gsap.fromTo(frame, { clipPath: 'inset(0 3% 0)' }, {
            clipPath: 'inset(0 0% 0)', ease: 'none',
            scrollTrigger: { trigger: scene, start: 'top 98%', end: 'top 30%', scrub: 0.45 },
          });
          gsap.fromTo(image, {
            yPercent: () => wide.matches ? -5 : -2,
            scale: () => wide.matches ? 1.16 : 1.07,
          }, {
            yPercent: () => wide.matches ? 5 : 2, ease: 'none',
            scrollTrigger: {
              trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true,
            },
          });
        });

        if (!wide.matches) return;
        gsap.utils.toArray<HTMLElement>('[data-chapter-title]:not(h1)').forEach((title) => {
          gsap.fromTo(title.querySelectorAll('[data-title-line]'), { yPercent: 85 }, {
            yPercent: 0, stagger: 0.06, ease: 'none',
            scrollTrigger: { trigger: title, start: 'top 98%', end: 'top 72%', scrub: 0.35 },
          });
        });
        gsap.utils.toArray<HTMLElement>('.home-section [data-reveal], .photo-scene [data-reveal], .operations-scene [data-reveal]').forEach((element) => {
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
    wide.addEventListener('change', refresh);
    return () => {
      revision += 1;
      preference.removeEventListener('change', refresh);
      wide.removeEventListener('change', refresh);
      cleanup?.();
    };
  }, []);

  return null;
}
