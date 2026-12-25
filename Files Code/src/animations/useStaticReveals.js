/**
 * Section reveals for static elements marked with `data-reveal`.
 *
 * - Uses GSAP ScrollTrigger (via useGSAP scoped context, so cleanup is automatic).
 * - Plays when an element scrolls into view, resets once it leaves the
 *   viewport, and replays when it re-enters from either direction.
 * - Honours `prefers-reduced-motion`: nothing is hidden or animated then.
 * - Elements already in view on mount (deep link / reload mid-page) reveal
 *   immediately instead of waiting for a scroll event.
 *
 * Optional attribute: data-reveal-delay="0.12" (seconds, for staggering).
 */
import { gsap, ScrollTrigger, useGSAP } from './gsap';

export function useStaticReveals(scopeRef) {
  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const elements = Array.from(root.querySelectorAll('[data-reveal]'));

        elements.forEach((el) => {
          const delay = parseFloat(el.dataset.revealDelay || '0') || 0;
          let revealed = false;

          gsap.set(el, { autoAlpha: 0, y: 30 });

          const show = () => {
            if (revealed) return;
            revealed = true;
            gsap.to(el, {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              delay,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          };

          const hide = () => {
            revealed = false;
            gsap.set(el, { autoAlpha: 0, y: 30 });
          };

          ScrollTrigger.create({
            trigger: el,
            start: 'top 88%',
            end: 'bottom top',
            onEnter: show,
            onEnterBack: show,
            onLeave: hide,
            onLeaveBack: hide,
          });

          // Already in view on first paint (e.g. page loaded on a hash).
          const rect = el.getBoundingClientRect();
          if (!revealed && rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
            show();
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
