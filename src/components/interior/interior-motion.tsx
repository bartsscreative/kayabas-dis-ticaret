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
      const layout = gsap.matchMedia(page);

      layout.add({ desktop: '(min-width: 64rem) and (min-height: 39rem) and (pointer: fine)', all: 'all' }, (context) => {
        const cleanup: (() => void)[] = [];
        const camera = page.querySelector('[data-inner-camera]');
        if (camera) {
          gsap.to(camera, { scale: 1.075, yPercent: 2, ease: 'none', scrollTrigger: {
            trigger: camera.closest('[data-inner-scene]'),
            start: 'top top', end: 'bottom top', scrub: 0.65,
          } });
        }

        page.querySelectorAll<HTMLElement>('[data-inner-reveal], [data-inner-step]').forEach((section) => {
          gsap.fromTo(section, { y: 18, opacity: 0.7 }, {
            y: 0, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 97%', end: 'top 66%', scrub: 0.38 },
          });
        });

        const network = page.querySelector('[data-network-dolly]');
        const globe = network?.querySelector<HTMLElement>('[data-globe-stage]');
        if (globe) {
          const lens = { distance: 0 };
          const sync = () => {
            globe.dataset.dolly = lens.distance.toFixed(3);
            globe.dispatchEvent(new Event('globe-dolly'));
          };
          gsap.timeline({
            defaults: { ease: 'none' },
            onUpdate: sync,
            scrollTrigger: { trigger: network, start: 'top top', end: 'bottom top', scrub: 0.62 },
          }).to(lens, { distance: -0.28, duration: 0.47 })
            .to(lens, { distance: 0.38, duration: 0.53 });
          cleanup.push(() => {
            delete globe.dataset.dolly;
            globe.dispatchEvent(new Event('globe-dolly'));
          });
        }

        const stage = page.querySelector<HTMLElement>('[data-transport-story]');
        const reel = stage?.querySelector<HTMLElement>('[data-transport-reel]');
        if (context.conditions?.desktop && stage && reel) {
          const frames = reel.querySelectorAll('.transport-frame');
          const number = stage.querySelector('[data-transport-number]');
          const progress = stage.querySelector<HTMLProgressElement>('[data-transport-progress]');
          stage.dataset.pinned = 'true';
          const travel = () => reel.scrollWidth - stage.clientWidth;
          let active = 0;
          gsap.to(reel, {
            x: () => -travel(),
            ease: 'none',
            onUpdate() {
              const fraction = 1 + this.progress() * (frames.length - 1);
              if (progress) progress.value = fraction;
              const chapter = Math.round(fraction);
              if (number && chapter !== active) number.textContent = String(chapter).padStart(2, '0');
              active = chapter;
            },
            scrollTrigger: {
              trigger: stage, start: 'top top', end: () => '+=' + travel(),
              pin: true, scrub: 0.68, invalidateOnRefresh: true,
            },
          });
          cleanup.push(() => {
            delete stage.dataset.pinned;
            if (progress) progress.value = 1;
            if (number) number.textContent = '01';
          });
        }
        return () => cleanup.forEach((undo) => undo());
      });
      restore = () => layout.revert();
      void document.fonts.ready.then(() => { if (revision === current) ScrollTrigger.refresh(); });
    }

    const refresh = () => { void mount().catch(() => {}); };
    refresh();
    motion.addEventListener('change', refresh);
    return () => {
      revision++;
      restore?.();
      motion.removeEventListener('change', refresh);
    };
  }, []);

  return null;
}
