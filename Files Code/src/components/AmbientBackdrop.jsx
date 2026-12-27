import { useRef } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { useFinePointer } from '../hooks/useMediaQuery';

/**
 * Fixed ambient backdrop: deep obsidian with restrained crimson / silver
 * glows, a faint diamond lattice, oversized drifting suit glyphs, a field of
 * small floating playing cards with cursor parallax, and a light film grain.
 * Purely decorative and non-interactive; always behind main content.
 */

/* Balanced, deliberate distribution across the viewport (x%, y%, scale, depth) */
const FLOATING_CARDS = [
  { x: 6, y: 12, size: 34, rot: -18, suit: 'spade', rank: 'A', depth: 0.4 },
  { x: 19, y: 42, size: 26, rot: 14, suit: 'heart', rank: 'Q', depth: 0.8 },
  { x: 9, y: 76, size: 40, rot: -28, suit: 'diamond', rank: '10', depth: 0.55 },
  { x: 29, y: 8, size: 24, rot: 22, suit: 'club', rank: 'J', depth: 0.35 },
  { x: 33, y: 64, size: 30, rot: -9, suit: 'spade', rank: 'K', depth: 0.9 },
  { x: 46, y: 26, size: 22, rot: 31, suit: 'heart', rank: '7', depth: 0.45 },
  { x: 54, y: 86, size: 36, rot: -21, suit: 'club', rank: 'A', depth: 0.7 },
  { x: 66, y: 14, size: 28, rot: 11, suit: 'diamond', rank: 'J', depth: 0.85 },
  { x: 73, y: 52, size: 42, rot: -14, suit: 'heart', rank: 'K', depth: 0.5 },
  { x: 84, y: 22, size: 24, rot: 26, suit: 'spade', rank: 'Q', depth: 0.75 },
  { x: 91, y: 68, size: 32, rot: -32, suit: 'diamond', rank: 'A', depth: 0.4 },
  { x: 62, y: 74, size: 25, rot: 18, suit: 'club', rank: '9', depth: 0.65 },
  { x: 42, y: 48, size: 20, rot: -6, suit: 'heart', rank: '10', depth: 0.3 },
  { x: 88, y: 90, size: 27, rot: 9, suit: 'spade', rank: 'J', depth: 0.6 },
];

const GLYPHS = { spade: '♠', heart: '♥', diamond: '♦', club: '♣' };

export function AmbientBackdrop() {
  const rootRef = useRef(null);
  const finePointer = useFinePointer();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.ambient__glyph--spade', {
          y: 28,
          x: 16,
          rotation: -9,
          duration: 12,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        gsap.to('.ambient__glyph--diamond', {
          y: -32,
          x: -18,
          rotation: 8,
          duration: 14,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        gsap.to('.ambient__glow--crimson', {
          xPercent: -4,
          yPercent: 4,
          duration: 18,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        gsap.to('.ambient__glow--midnight', {
          xPercent: 5,
          yPercent: -5,
          duration: 22,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

        /* Continuous seamless drift + axial spin for the floating cards */
        const cards = gsap.utils.toArray('.float-card', rootRef.current);
        cards.forEach((card, index) => {
          const drift = 14 + (index % 5) * 7;
          const duration = 10 + (index % 6) * 2.4;
          gsap.to(card.querySelector('.float-card__drift'), {
            x: index % 2 === 0 ? drift : -drift,
            y: index % 3 === 0 ? -drift * 0.8 : drift * 0.7,
            rotation: `+=${index % 2 === 0 ? 10 : -12}`,
            duration,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: -(index * 1.3),
          });

          if (index % 3 === 0) {
            const spin = card.querySelector('.float-card__face');
            gsap.to(spin, {
              rotationY: 360,
              duration: 16 + (index % 4) * 4,
              ease: 'none',
              repeat: -1,
              delay: -(index * 2),
            });
          }
        });

        /* Cursor-driven parallax with layered depth */
        if (finePointer) {
          const setters = cards.map((card) => ({
            depth: parseFloat(card.dataset.depth || '0.5'),
            x: gsap.quickTo(card, 'x', { duration: 1.1, ease: 'power3.out' }),
            y: gsap.quickTo(card, 'y', { duration: 1.1, ease: 'power3.out' }),
          }));

          const onMove = (event) => {
            const nx = (event.clientX / window.innerWidth - 0.5) * 2;
            const ny = (event.clientY / window.innerHeight - 0.5) * 2;
            setters.forEach(({ depth, x, y }) => {
              const strength = 12 + depth * 38;
              x(-nx * strength);
              y(-ny * strength);
            });
          };
          window.addEventListener('pointermove', onMove, { passive: true });
          return () => window.removeEventListener('pointermove', onMove);
        }

        return undefined;
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [finePointer], revertOnUpdate: true },
  );

  return (
    <div className="ambient" ref={rootRef} aria-hidden="true">
      <div className="ambient__glow ambient__glow--midnight" />
      <div className="ambient__glow ambient__glow--crimson" />
      <div className="ambient__glow ambient__glow--silver" />
      <div className="ambient__glow ambient__glow--crimson-low" />
      <div className="ambient__lattice" />
      <span className="ambient__glyph ambient__glyph--spade">&#9824;</span>
      <span className="ambient__glyph ambient__glyph--diamond">&#9830;</span>

      <div className="ambient__floating-cards">
        {FLOATING_CARDS.map((card, index) => (
          <span
            key={index}
            className={`float-card float-card--${card.suit}`}
            data-depth={card.depth}
            style={{
              left: `${card.x}%`,
              top: `${card.y}%`,
              '--card-w': `${card.size}px`,
              '--card-rot': `${card.rot}deg`,
              '--card-opacity': `${0.1 + (card.depth * 0.12)}`,
            }}
          >
            <span className="float-card__drift">
              <span className="float-card__face">
                <span className="float-card__index">
                  {card.rank}
                  {GLYPHS[card.suit]}
                </span>
                <span className="float-card__suit">{GLYPHS[card.suit]}</span>
              </span>
            </span>
          </span>
        ))}
      </div>

      <div className="ambient__grain" />
      <div className="ambient__vignette" />
    </div>
  );
}
