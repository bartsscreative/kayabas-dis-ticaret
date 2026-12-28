'use client';

import { useEffect } from 'react';

export function HomeMotion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.querySelector<HTMLElement>('main.home');
    if (!root) return;

    let cleanup: (() => void) | undefined;
    let revision = 0;

    async function configure() {
      const current = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (motion.matches || !root) return;

      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (current !== revision) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: true, autoRaf: true, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);

      const context = gsap.context(() => {
        root.querySelectorAll<HTMLElement>('[data-scene]').forEach((scene) => {
          const isHero = scene.hasAttribute('data-hero');
          const camera = scene.querySelector('[data-camera]');
          const mask = scene.querySelector('[data-mask]');
          const globe = scene.querySelector('[data-globe-stage]');
          const scroll = { trigger: scene, start: 'top 90%', end: 'top 44%', scrub: 0.75 };

          if (camera) {
            gsap.fromTo(camera, { scale: isHero ? 1 : 1.04, yPercent: 0 }, {
              scale: isHero ? 1.16 : 1.15, yPercent: isHero ? 3 : -3, ease: 'none',
              scrollTrigger: { trigger: scene, start: isHero ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.9 },
            });
          }
          if (mask) {
            gsap.fromTo(mask, { clipPath: 'inset(4% 2% 4% 2%)' }, {
              clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: scroll,
            });
          }
          if (globe) {
            gsap.fromTo(globe, { y: 48, scale: 0.92, opacity: 0.65 }, {
              y: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: scroll,
            });
          }

          const items = scene.querySelectorAll('[data-reveal]');
          gsap.fromTo(items, {
            opacity: isHero ? 0.72 : 0.65, y: isHero ? 18 : 23, filter: 'blur(2px)',
          }, {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: isHero ? 0.8 : 1, stagger: 0.09,
            ease: isHero ? 'power2.out' : 'none', ...(!isHero && { scrollTrigger: scroll }),
          });
        });
      }, root);

      const layouts = gsap.matchMedia();
      layouts.add('(min-width: 64rem) and (min-height: 39rem) and (pointer: fine)', () => {
        const stage = root.querySelector<HTMLElement>('[data-logistics]');
        const track = stage?.querySelector<HTMLElement>('[data-track]');
        if (!stage || !track) return;
        stage.dataset.horizontal = 'true';
        const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth);
        gsap.to(track, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: {
            trigger: stage, start: 'top top', end: () => '+=' + distance(),
            pin: true, scrub: 0.75, invalidateOnRefresh: true, anticipatePin: 1,
          },
        });
        return () => { delete stage.dataset.horizontal; };
      });

      const refresh = () => {
        if (current === revision) ScrollTrigger.refresh();
      };
      void document.fonts.ready.then(refresh);
      cleanup = () => {
        layouts.revert();
        context.revert();
        lenis.destroy();
      };
    }

    const update = () => { void configure().catch(() => {}); };
    update();
    motion.addEventListener('change', update);
    return () => {
      revision += 1;
      motion.removeEventListener('change', update);
      cleanup?.();
    };
  }, []);

  return null;
}
