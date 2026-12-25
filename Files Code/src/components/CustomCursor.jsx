import { useRef } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery';

/**
 * Optional custom cursor (desktop / fine pointers only).
 * A small crimson dot follows the pointer exactly while a silver ring trails
 * behind with GSAP quickTo. Disabled for touch devices and reduced motion.
 */
export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  useGSAP(
    () => {
      if (!enabled) return undefined;

      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return undefined;

      const root = document.documentElement;
      root.classList.add('has-custom-cursor');
      gsap.set([ring, dot], { autoAlpha: 0 });

      const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
      const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });

      let visible = false;
      const show = () => {
        if (visible) return;
        visible = true;
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.2, overwrite: 'auto' });
      };
      const hide = () => {
        if (!visible) return;
        visible = false;
        gsap.to([ring, dot], { autoAlpha: 0, duration: 0.18, overwrite: 'auto' });
      };

      const onMove = (event) => {
        ringX(event.clientX);
        ringY(event.clientY);
        dotX(event.clientX);
        dotY(event.clientY);
        show();
      };

      const onOver = (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const interactive = target?.closest(
          'a, button, input, textarea, select, label, [role="button"], [data-cursor="hover"]',
        );
        ring.classList.toggle('is-hover', Boolean(interactive));
      };

      const onDown = () => ring.classList.add('is-down');
      const onUp = () => ring.classList.remove('is-down');
      const onLeave = () => hide();

      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerover', onOver, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('pointerup', onUp, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);

      return () => {
        root.classList.remove('has-custom-cursor');
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerover', onOver);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        document.documentElement.removeEventListener('pointerleave', onLeave);
      };
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <span className="cursor__ring" ref={ringRef} />
      <span className="cursor__dot" ref={dotRef} />
    </div>
  );
}
