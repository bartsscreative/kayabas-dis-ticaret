'use client';

import { useEffect } from 'react';

export function InteriorMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('.interior');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!page) return;
    let restore: (() => void) | undefined;
    let revision = 0;

    async function mount() {
      const current = ++revision;
      restore?.();
      restore = undefined;
      if (!page || motion.matches) return;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (current !== revision) return;
      gsap.registerPlugin(ScrollTrigger);
      const layout = gsap.context(() => {
        const camera = page.querySelector('[data-inner-camera]');
        if (camera) {
          gsap.to(camera, { scale: 1.06, ease: 'none', scrollTrigger: {
            trigger: camera.closest('[data-inner-scene]'),
            start: 'top top', end: 'bottom top', scrub: 0.65,
          } });
        }

        page.querySelectorAll<HTMLElement>('[data-inner-reveal], [data-inner-step], [data-reveal]').forEach((section) => {
          gsap.fromTo(section, { y: 18 }, {
            y: 0, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 97%', end: 'top 72%', scrub: 0.38 },
          });
        });
      }, page);
      restore = () => layout.revert();
      void document.fonts.ready.then(() => { if (revision === current) ScrollTrigger.refresh(); });
    }

    const refresh = () => { void mount().catch(() => {}); };
    refresh();
    motion.addEventListener('change', refresh);
    return () => {
      revision += 1;
      restore?.();
      motion.removeEventListener('change', refresh);
    };
  }, []);

  return null;
}
