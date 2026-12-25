import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { site } from '../data/site';
import { useSound } from '../sound/SoundProvider';
import { scrollToSection } from '../utils/scroll';
import { Suit } from './Suit';
import { SoundToggle } from './SoundToggle';

/**
 * Floating glass navbar for desktop / large tablet (≥ 900px).
 * Hidden below 900px, where the gear navigation takes over.
 */
export function Navbar({ activeSection = 'home' }) {
  const { playClick } = useSound();
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const listRef = useRef(null);
  const indicatorRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Slide the active pill behind the current link. Repositions without
  // animation on first paint and on resize, animates on active change.
  useGSAP(
    () => {
      const list = listRef.current;
      const indicator = indicatorRef.current;
      if (!list || !indicator) return undefined;

      const place = (animate) => {
        const active = list.querySelector('.navbar__link.is-active');
        if (!active) return;
        const x = active.offsetLeft;
        const width = active.offsetWidth;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!animate || reduced) {
          gsap.set(indicator, { x, width, autoAlpha: 1 });
        } else {
          gsap.to(indicator, {
            x,
            width,
            autoAlpha: 1,
            duration: 0.45,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }
      };

      const firstRun = indicator.dataset.placed !== 'yes';
      indicator.dataset.placed = 'yes';
      place(!firstRun);

      const observer = new ResizeObserver(() => place(false));
      observer.observe(list);

      return () => observer.disconnect();
    },
    { dependencies: [activeSection], scope: navRef, revertOnUpdate: false },
  );

  const handleNav = (event, id) => {
    event.preventDefault();
    playClick();
    scrollToSection(id);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="navbar" aria-label="Primary" ref={navRef}>
        <div className="navbar__links" ref={listRef}>
          <span
            className="navbar__indicator"
            ref={indicatorRef}
            aria-hidden="true"
          />
          {site.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleNav(event, item.id)}
              >
                <Suit name={item.suit} className="navbar__suit" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
        <span className="navbar__divider" aria-hidden="true" />
        <SoundToggle className="navbar__sound" />
      </nav>
    </header>
  );
}
