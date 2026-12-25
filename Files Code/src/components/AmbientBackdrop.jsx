import { useRef } from 'react';
import { gsap, useGSAP } from '../animations/gsap';

/**
 * Fixed ambient backdrop: deep obsidian with restrained crimson / silver
 * glows, a faint diamond lattice, two oversized drifting suit glyphs and a
 * light film grain. Purely decorative and non-interactive.
 */
export function AmbientBackdrop() {
  const rootRef = useRef(null);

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
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div className="ambient" ref={rootRef} aria-hidden="true">
      <div className="ambient__glow ambient__glow--crimson" />
      <div className="ambient__glow ambient__glow--silver" />
      <div className="ambient__glow ambient__glow--crimson-low" />
      <div className="ambient__lattice" />
      <span className="ambient__glyph ambient__glyph--spade">&#9824;</span>
      <span className="ambient__glyph ambient__glyph--diamond">&#9830;</span>
      <div className="ambient__grain" />
      <div className="ambient__vignette" />
    </div>
  );
}
