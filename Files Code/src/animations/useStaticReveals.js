/**
 * Global cinematic scroll animation system.
 *
 * Every section marked with `data-cinema` owns one coordinated GSAP timeline
 * with its own choreography (card deals, 3D flips, clip-path / mask reveals,
 * blur-to-sharp, staggered layers and depth parallax). Timelines replay when
 * the visitor leaves and re-enters a section in either direction.
 *
 * - Built with GSAP + ScrollTrigger inside a `useGSAP` context (automatic
 *   cleanup of every timeline, tween and ScrollTrigger on unmount/update).
 * - Honours `prefers-reduced-motion`: nothing is hidden or animated.
 * - No scroll-jacking and no layout shifts — transforms/clip-path only.
 * - `clearProps` restores CSS hover transitions once each reveal finishes.
 */
import { gsap, ScrollTrigger, useGSAP } from './gsap';

const CLEAR = 'transform,opacity,visibility,clipPath,filter';

const hidden = (el) =>
  gsap.set(el, {
    autoAlpha: 0,
    clearProps: '',
  });

/** Distinct choreography per section, sharing the same playing-card language. */
const CHOREOGRAPHY = {
  home: (tl, q, section) => {
    const king = q('.royal-character--king .royal-character__art');
    if (king.length) {
      tl.fromTo(
        king,
        {
          autoAlpha: 0,
          rotationY: -48,
          rotationZ: -8,
          scale: 0.82,
          x: -40,
          clipPath: 'inset(0 100% 0 0 round 18px)',
          transformPerspective: 1200,
        },
        {
          autoAlpha: 1,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          x: 0,
          clipPath: 'inset(0 0% 0 0 round 18px)',
          duration: 1.35,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0,
      );
    }
    const visual = q('.hero__visual');
    if (visual.length) {
      tl.fromTo(
        visual,
        { autoAlpha: 0, y: 42, scale: 0.94 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.15,
      );
    }
    const lines = q('.eyebrow__line');
    if (lines.length) {
      tl.fromTo(
        lines,
        { scaleX: 0, transformOrigin: '0% 50%' },
        { scaleX: 1, duration: 0.9, ease: 'power2.inOut', clearProps: 'transform' },
        0.35,
      );
    }
    return section;
  },

  about: (tl, q) => {
    const head = q('.section-head');
    const fan = q('.about__fan');
    const blocks = q('.about-block');
    const queen = q('.royal-character--queen .royal-character__art');

    if (head.length) {
      tl.fromTo(
        head,
        {
          autoAlpha: 0,
          y: 34,
          rotationX: 16,
          filter: 'blur(8px)',
          clipPath: 'inset(0 0 100% 0)',
          transformPerspective: 1100,
          transformOrigin: '50% 100%',
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationX: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(0 0 0% 0)',
          duration: 1,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0,
      );
    }

    if (fan.length) {
      tl.fromTo(
        fan,
        {
          autoAlpha: 0,
          y: 60,
          rotationY: -38,
          rotationZ: -6,
          scale: 0.86,
          transformPerspective: 1400,
          transformOrigin: '50% 50%',
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          duration: 1.2,
          ease: 'back.out(1.25)',
          clearProps: CLEAR,
        },
        0.18,
      );
    }

    if (blocks.length) {
      tl.fromTo(
        blocks,
        {
          autoAlpha: 0,
          y: 44,
          rotationY: (i) => (i % 2 === 0 ? 28 : -28),
          rotationX: 10,
          filter: 'blur(6px)',
          clipPath: 'inset(0 0 100% 0)',
          transformPerspective: 1200,
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.95,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.3,
      );
    }

    if (queen.length) {
      tl.fromTo(
        queen,
        {
          autoAlpha: 0,
          rotationY: 65,
          scale: 0.78,
          x: -30,
          transformPerspective: 1200,
        },
        {
          autoAlpha: 1,
          rotationY: 0,
          scale: 1,
          x: 0,
          duration: 1.3,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.1,
      );
    }
  },

  portfolio: (tl, q) => {
    const head = q('.section-head');
    const tabs = q('.portfolio__tabs-row');
    const panelTop = q('.portfolio-panel__top');
    const chipGroups = q('.portfolio-panel__chips .chip');
    const collections = q('.collection');
    const cards = q('.work-card');
    const jack = q('.royal-character--jack .royal-character__art');

    if (head.length) {
      tl.fromTo(
        head,
        {
          autoAlpha: 0,
          y: 36,
          rotationX: 18,
          filter: 'blur(8px)',
          clipPath: 'inset(100% 0 0 0)',
          transformPerspective: 1100,
          transformOrigin: '50% 0%',
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationX: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(0% 0 0 0)',
          duration: 1,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0,
      );
    }

    if (tabs.length) {
      tl.fromTo(
        tabs,
        {
          autoAlpha: 0,
          y: 26,
          rotationX: -55,
          scale: 0.92,
          transformPerspective: 1200,
          transformOrigin: '50% 0%',
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.95,
          ease: 'back.out(1.2)',
          clearProps: CLEAR,
        },
        0.16,
      );
    }

    if (panelTop.length) {
      tl.fromTo(
        panelTop,
        { autoAlpha: 0, y: 28, filter: 'blur(5px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.24,
      );
    }

    if (chipGroups.length) {
      tl.fromTo(
        chipGroups,
        {
          autoAlpha: 0,
          y: 16,
          rotationZ: (i) => (i % 2 === 0 ? -8 : 8),
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationZ: 0,
          duration: 0.7,
          stagger: 0.055,
          ease: 'back.out(1.8)',
          clearProps: CLEAR,
        },
        0.38,
      );
    }

    if (collections.length) {
      tl.fromTo(
        collections,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.05,
          stagger: 0.18,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
        },
        0.34,
      );
    }

    if (cards.length) {
      tl.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 36,
          rotationY: 34,
          z: -80,
          scale: 0.9,
          transformPerspective: 1300,
          transformOrigin: '50% 50%',
        },
        {
          autoAlpha: 1,
          y: 0,
          rotationY: 0,
          z: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.065,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.46,
      );
    }

    if (jack.length) {
      tl.fromTo(
        jack,
        {
          autoAlpha: 0,
          rotationY: -60,
          scale: 0.8,
          y: 30,
          transformPerspective: 1200,
        },
        {
          autoAlpha: 1,
          rotationY: 0,
          scale: 1,
          y: 0,
          duration: 1.25,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.2,
      );
    }
  },

  contact: (tl, q) => {
    const head = q('.contact__head');
    const channels = q('.contact__channels');
    const channelItems = q('.contact__email, .contact__socials-block');
    const form = q('.contact__form-wrap');
    const joker = q('.royal-character--joker .royal-character__art');

    if (head.length) {
      tl.fromTo(
        head,
        {
          autoAlpha: 0,
          x: -36,
          rotationY: -26,
          filter: 'blur(8px)',
          clipPath: 'inset(0 100% 0 0)',
          transformPerspective: 1200,
        },
        {
          autoAlpha: 1,
          x: 0,
          rotationY: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(0 0% 0 0)',
          duration: 1,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0,
      );
    }

    if (channels.length) {
      tl.fromTo(
        channels,
        { autoAlpha: 0, y: 34, rotationX: 24, transformPerspective: 1100 },
        {
          autoAlpha: 1,
          y: 0,
          rotationX: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.18,
      );
    }

    if (channelItems.length) {
      tl.fromTo(
        channelItems,
        { autoAlpha: 0, y: 24, rotationZ: -4 },
        {
          autoAlpha: 1,
          y: 0,
          rotationZ: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'back.out(1.3)',
          clearProps: CLEAR,
        },
        0.28,
      );
    }

    if (form.length) {
      tl.fromTo(
        form,
        {
          autoAlpha: 0,
          x: 54,
          rotationY: 32,
          rotationZ: 3,
          scale: 0.9,
          clipPath: 'inset(0 100% 0 0)',
          transformPerspective: 1400,
        },
        {
          autoAlpha: 1,
          x: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.15,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.24,
      );
    }

    if (joker.length) {
      tl.fromTo(
        joker,
        {
          autoAlpha: 0,
          rotationY: 55,
          rotationZ: 10,
          scale: 0.8,
          transformPerspective: 1200,
        },
        {
          autoAlpha: 1,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          duration: 1.3,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.14,
      );
    }
  },

  footer: (tl, q) => {
    const brand = q('.site-footer__brand');
    const cols = q('.site-footer__col');
    const bottom = q('.site-footer__bottom');

    if (brand.length) {
      tl.fromTo(
        brand,
        {
          autoAlpha: 0,
          x: -30,
          rotationY: -22,
          transformPerspective: 1100,
        },
        {
          autoAlpha: 1,
          x: 0,
          rotationY: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0,
      );
    }
    if (cols.length) {
      tl.fromTo(
        cols,
        { autoAlpha: 0, y: 34, rotationZ: (i) => (i ? 6 : -6) },
        {
          autoAlpha: 1,
          y: 0,
          rotationZ: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'back.out(1.2)',
          clearProps: CLEAR,
        },
        0.14,
      );
    }
    if (bottom.length) {
      tl.fromTo(
        bottom,
        { autoAlpha: 0, y: 18, filter: 'blur(4px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.7,
          ease: 'power3.out',
          clearProps: CLEAR,
        },
        0.3,
      );
    }
  },
};

export function useStaticReveals(scopeRef) {
  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const sections = Array.from(root.querySelectorAll('[data-cinema]'));

        sections.forEach((section) => {
          const variant = section.dataset.cinema;
          const build = CHOREOGRAPHY[variant];
          if (!build) return;

          const q = gsap.utils.selector(section);
          hidden(q('[data-reveal]'));

          const tl = gsap.timeline({ paused: true });
          build(tl, q, section);

          // Layered depth parallax on the section's royal character.
          const character = q('.royal-character');
          if (character.length) {
            gsap.fromTo(
              character,
              { yPercent: 9, rotation: -4 },
              {
                yPercent: -9,
                rotation: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9,
                },
              },
            );
          }

          // Replay the entire coordinated sequence on every entry.
          const replay = () => tl.restart(true);
          const reset = () => tl.pause(0);

          ScrollTrigger.create({
            trigger: section,
            start: 'top 82%',
            end: 'bottom 8%',
            onEnter: replay,
            onEnterBack: replay,
            onLeave: reset,
            onLeaveBack: reset,
          });

          // Sections visible on initial paint (or deep links) start immediately.
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.82 && rect.bottom > 0) {
            replay();
          }
        });

        const refresh = () => ScrollTrigger.refresh();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(refresh).catch(() => {});
        }
        window.addEventListener('load', refresh);

        return () => {
          window.removeEventListener('load', refresh);
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );
}
