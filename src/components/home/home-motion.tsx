'use client';

import { useEffect } from 'react';

const cinematicLayout = '(min-width: 64rem) and (min-height: 39rem) and (pointer: fine)';
const desktopPointer = '(hover: hover) and (pointer: fine)';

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
      const lenis = new Lenis({ anchors: true, lerp: 0.115, smoothWheel: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick, false, true);
      lenis.on('scroll', ScrollTrigger.update);

      const layout = gsap.matchMedia(root);
      layout.add({ wide: cinematicLayout, pointer: desktopPointer, all: 'all' }, (context) => {
        const wide = Boolean(context.conditions?.wide);
        const reset: (() => void)[] = [];
        root.dataset.overlap = wide ? 'wide' : 'compact';
        reset.push(() => { delete root.dataset.overlap; });

        root.querySelectorAll<HTMLElement>('[data-scene]').forEach((scene) => {
          const camera = scene.querySelector('[data-camera]');
          const title = scene.querySelector('.scene-title');
          const reveals = scene.querySelectorAll('[data-reveal]');

          if (scene.hasAttribute('data-hero')) {
            const copy = scene.querySelector('[data-hero-copy]');
            const dissolve = scene.querySelector('[data-hero-dissolve]');
            const horizon = scene.querySelector('[data-hero-horizon]');
            const plane = scene.querySelector('[data-hero-plane]');
            const light = scene.querySelector('[data-hero-light]');
            const lines = scene.querySelectorAll('[data-title-line]');
            gsap.timeline({ defaults: { ease: 'power3.out' } })
              .fromTo(lines, { yPercent: 102 }, { yPercent: 0, duration: 1.12, stagger: 0.13 })
              .fromTo(reveals, { opacity: 0.3, y: 14 }, { opacity: 1, y: 0, duration: 0.84, stagger: 0.1 }, 0.18);

            if (context.conditions?.pointer && plane) {
              gsap.set(plane, { scale: 1.025 });
              const x = gsap.quickTo(plane, 'xPercent', { duration: 0.85, ease: 'power3.out' });
              const y = gsap.quickTo(plane, 'yPercent', { duration: 0.85, ease: 'power3.out' });
              const follow = (event: PointerEvent) => {
                if (event.pointerType !== 'mouse') return;
                const bounds = scene.getBoundingClientRect();
                x(((event.clientX - bounds.left) / bounds.width - 0.5) * -1.65);
                y(((event.clientY - bounds.top) / bounds.height - 0.5) * -1.2);
              };
              const center = () => { x(0); y(0); };
              scene.addEventListener('pointermove', follow, { passive: true });
              scene.addEventListener('pointerleave', center);
              reset.push(() => {
                scene.removeEventListener('pointermove', follow);
                scene.removeEventListener('pointerleave', center);
              });
            }

            const hero = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: scene, start: 'top top',
                end: () => wide ? '+=' + Math.round(window.innerHeight * 0.76) : 'bottom 25%',
                pin: wide, scrub: wide ? 0.66 : 0.32, invalidateOnRefresh: true,
              },
            });
            if (camera) hero.to(camera, {
              scale: wide ? 1.26 : 1.11, xPercent: wide ? -2.1 : -0.6, yPercent: wide ? 3 : 1.4,
              duration: 1,
            }, 0);
            if (copy) hero.to(copy, { yPercent: -17, autoAlpha: 0, duration: 0.55 }, 0.27);
            if (horizon) hero.to(horizon, { y: 10, autoAlpha: 0, duration: 0.35 }, 0.28);
            if (light) hero.fromTo(light, { xPercent: 5, yPercent: -5, opacity: 0.32 }, {
              xPercent: -15, yPercent: 9, opacity: 0.59, duration: 0.55,
            }, 0).to(light, { xPercent: -22, opacity: 0.12, duration: 0.45 }, 0.55);
            if (dissolve) hero.to(dissolve, { opacity: 0.72, duration: 0.48 }, 0.52);
            return;
          }

          const entry = { trigger: scene, start: 'top 88%', end: 'top 37%', scrub: wide ? 0.63 : 0.33 };
          if (title) gsap.fromTo(title, { y: 21, clipPath: 'inset(0% 0% 32% 0%)' }, {
            y: 0, clipPath: 'inset(-8% -3% -16% -3%)', ease: 'none', scrollTrigger: entry,
          });
          gsap.fromTo(reveals, { opacity: 0.68, y: 16 }, {
            opacity: 1, y: 0, stagger: 0.11, ease: 'none', scrollTrigger: entry,
          });

          const globe = scene.querySelector<HTMLElement>('[data-globe-stage]');
          if (globe) {
            const lens = { distance: 0.52 };
            const syncLens = () => {
              globe.dataset.dolly = lens.distance.toFixed(3);
              globe.dispatchEvent(new Event('globe-dolly'));
            };
            gsap.fromTo(globe, { y: wide ? 56 : 22, opacity: 0.68, clipPath: 'inset(10% 0% 0% 0%)' }, {
              y: 0, opacity: 1, clipPath: 'inset(0%)', ease: 'none',
              scrollTrigger: { ...entry, start: 'top 98%', end: 'top 55%' },
            });
            gsap.timeline({
              onUpdate: syncLens, defaults: { ease: 'none' },
              scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: wide ? 0.75 : 0.38 },
            }).to(lens, { distance: wide ? -0.15 : -0.12, duration: 0.52 })
              .to(lens, { distance: 0.38, duration: 0.48 });
            syncLens();
            reset.push(() => {
              delete globe.dataset.dolly;
              globe.dispatchEvent(new Event('globe-dolly'));
            });
          }

          if (scene.id === 'trade' && wide) {
            ScrollTrigger.create({
              trigger: scene, start: 'top top', end: () => '+=' + Math.round(window.innerHeight * 0.32),
              pin: true, invalidateOnRefresh: true,
            });
          }

          const mask = scene.querySelector('[data-mask]');
          const veil = scene.querySelector('[data-veil]');
          if (camera && mask && veil) {
            const frame = { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: wide ? 0.74 : 0.38 };
            const reverse = scene.id === 'industry';
            gsap.fromTo(camera, { scale: 1.045, yPercent: -2, xPercent: reverse ? -1 : 0 }, {
              scale: wide ? 1.18 : 1.095, yPercent: 2, xPercent: reverse ? 1 : -1, ease: 'none', scrollTrigger: frame,
            });
            gsap.fromTo(mask, { clipPath: 'inset(7% 0% 0% 0%)' }, {
              clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: entry,
            });
            gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: frame })
              .fromTo(veil, { opacity: 0.74 }, { opacity: 0, duration: 0.34 })
              .to(veil, { opacity: 0.44, duration: 0.33 }, 0.67);
            if (wide) gsap.fromTo(scene.querySelector('.photo-copy'), { x: reverse ? 30 : -22 }, {
              x: 0, ease: 'none', scrollTrigger: entry,
            });
          }

          const stage = scene.querySelector<HTMLElement>('[data-logistics]');
          const track = stage?.querySelector<HTMLElement>('[data-track]');
          if (!wide || !stage || !track) return;

          const panels = [...track.querySelectorAll<HTMLElement>('.transport-panel')];
          const number = stage.querySelector<HTMLElement>('[data-slide-number]');
          const gauge = stage.querySelector<HTMLProgressElement>('[data-track-progress]');
          const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth);
          let active = -1;
          function updateProgress(position: number) {
            const step = position * (panels.length - 1);
            const closest = Math.round(step);
            if (gauge) gauge.value = 1 + step;
            if (closest !== active) {
              active = closest;
              panels.forEach((panel, index) => panel.toggleAttribute('data-active', index === active));
              if (number) number.textContent = String(active + 1).padStart(2, '0');
            }
            panels.forEach((panel, index) => {
              const offset = step - index;
              const strength = 1 - Math.min(1, Math.abs(offset));
              const pan = gsap.utils.clamp(-2.8, 2.8, offset * 3);
              panel.style.setProperty('--transport-pan', pan.toFixed(2) + '%');
              panel.style.setProperty('--transport-emphasis', (0.46 + 0.54 * strength * (2 - strength)).toFixed(3));
              panel.style.setProperty('--transport-depth', (1.025 + strength * 0.055).toFixed(3));
            });
          }

          stage.dataset.horizontal = 'true';
          updateProgress(0);
          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            onUpdate() { updateProgress(this.progress()); },
            scrollTrigger: {
              trigger: stage, start: 'top top', end: () => '+=' + distance(),
              pin: true, scrub: 0.72, invalidateOnRefresh: true,
            },
          });
          reset.push(() => {
            delete stage.dataset.horizontal;
            panels.forEach((panel) => {
              panel.removeAttribute('data-active');
              panel.style.removeProperty('--transport-pan');
              panel.style.removeProperty('--transport-emphasis');
              panel.style.removeProperty('--transport-depth');
            });
            if (number) number.textContent = '01';
            if (gauge) gauge.value = 1;
          });
        });

        return () => reset.forEach((restore) => restore());
      });

      const refresh = () => { if (current === revision) ScrollTrigger.refresh(); };
      void document.fonts.ready.then(refresh);
      cleanup = () => {
        gsap.ticker.remove(tick);
        layout.revert();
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
