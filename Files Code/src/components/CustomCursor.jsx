import { useRef } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery';

const SUITS = [
  { glyph: '♠', name: 'spade', color: '#14151B' },
  { glyph: '♥', name: 'heart', color: '#B82032' },
  { glyph: '♦', name: 'diamond', color: '#B82032' },
  { glyph: '♣', name: 'club', color: '#14151B' },
];
const RANKS = ['A', 'K', 'Q', 'J', '10'];
const MAX_LIVE_CARDS = 11;

/**
 * Desktop / fine-pointer custom cursor plus a cinematic playing-card
 * distribution trail.
 *
 * Moving the pointer deals small cards along its path with inertia, varied
 * rotation, scale and depth; each card then drifts, turns and fades away as if
 * discarded from a deck. Strict DOM cap, GSAP-driven, fully non-interactive.
 * Disabled for touch devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const trailRef = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  useGSAP(
    () => {
      if (!enabled) return undefined;

      const ring = ringRef.current;
      const dot = dotRef.current;
      const trail = trailRef.current;
      if (!ring || !dot || !trail) return undefined;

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

      /* ---- Card distribution trail ----------------------------------- */
      const rand = gsap.utils.random;
      const liveCards = new Set();
      let lastX = 0;
      let lastY = 0;
      let lastSpawn = 0;
      let hasLast = false;

      const spawnCard = (x, y, vx, vy) => {
        if (document.hidden || liveCards.size >= MAX_LIVE_CARDS) return;

        const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
        const rank = RANKS[Math.floor(Math.random() * RANKS.length)];
        const card = document.createElement('span');
        card.className = `trail-card trail-card--${suit.name}`;
        card.style.setProperty('--trail-suit-color', suit.color);
        card.innerHTML =
          `<span class="trail-card__corner">${rank}${suit.glyph}</span>` +
          `<span class="trail-card__suit">${suit.glyph}</span>`;
        trail.appendChild(card);
        liveCards.add(card);

        const side = Math.random() > 0.5 ? 1 : -1;
        const dealX = vx * 0.14 + rand(-18, 18);
        const dealY = vy * 0.14 + rand(-14, 14);
        const driftX = dealX + rand(-22, 22);
        const driftY = dealY + rand(20, 54);
        const startRot = rand(-48, 48);
        const spin = side * rand(55, 145);

        gsap.set(card, {
          x: x - 11,
          y: y - 16,
          rotation: startRot,
          rotationY: side * rand(40, 75),
          rotationX: rand(-18, 18),
          scale: 0.38,
          autoAlpha: 0,
          transformPerspective: 700,
          force3D: true,
        });

        gsap
          .timeline({
            onComplete: () => {
              liveCards.delete(card);
              card.remove();
            },
          })
          .to(card, {
            x: x - 11 + dealX,
            y: y - 16 + dealY,
            rotation: startRot + side * rand(8, 24),
            rotationY: rand(-14, 14),
            rotationX: 0,
            scale: rand(0.84, 1.06),
            autoAlpha: rand(0.62, 0.92),
            duration: 0.34,
            ease: 'power3.out',
          })
          .to(card, {
            x: x - 11 + driftX,
            y: y - 16 + driftY,
            rotation: startRot + spin,
            rotationY: -side * rand(35, 80),
            scale: rand(0.26, 0.42),
            autoAlpha: 0,
            duration: 0.72,
            ease: 'power2.in',
          });
      };

      const onMove = (event) => {
        ringX(event.clientX);
        ringY(event.clientY);
        dotX(event.clientX);
        dotY(event.clientY);
        show();

        if (event.pointerType === 'touch') return;
        const now = performance.now();
        if (hasLast) {
          const dx = event.clientX - lastX;
          const dy = event.clientY - lastY;
          const distance = Math.hypot(dx, dy);
          if (distance > 34 && now - lastSpawn > 58) {
            spawnCard(event.clientX, event.clientY, dx, dy);
            lastSpawn = now;
            lastX = event.clientX;
            lastY = event.clientY;
          }
        } else {
          lastX = event.clientX;
          lastY = event.clientY;
          hasLast = true;
        }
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
        liveCards.forEach((card) => {
          gsap.killTweensOf(card);
          card.remove();
        });
        liveCards.clear();
      };
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <span className="cursor__trail" ref={trailRef} />
      <span className="cursor__ring" ref={ringRef} />
      <span className="cursor__dot" ref={dotRef} />
    </div>
  );
}
