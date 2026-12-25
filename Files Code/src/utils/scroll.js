import { gsap } from '../animations/gsap';

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

let activeTween = null;

/** Instant jump that always lands the element flush with the viewport top. */
function jumpTo(target) {
  const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));
  window.scrollTo({ top, left: 0, behavior: 'auto' });
}

/**
 * Smoothly scroll to a section by id.
 * Uses GSAP ScrollToPlugin; jumps instantly for reduced-motion visitors.
 */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  if (prefersReducedMotion()) {
    jumpTo(target);
  } else {
    if (activeTween) activeTween.kill();
    activeTween = gsap.to(window, {
      duration: 0.95,
      ease: 'power3.inOut',
      scrollTo: { y: target, autoKill: true },
      overwrite: 'auto',
      onComplete: () => {
        activeTween = null;
      },
      onInterrupt: () => {
        activeTween = null;
      },
    });
  }

  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
}

/**
 * Honour a section hash present on first load (e.g. `/#portfolio`).
 * The page is rendered by React, so the browser's native fragment jump can
 * fire before the target exists — we align the viewport ourselves after the
 * first paint and once more when web fonts finish loading (unless the visitor
 * has already scrolled away). Returns a cleanup for pending work.
 */
export function scrollToHashOnLoad() {
  const raw = (window.location.hash || '').replace(/^#/, '');
  if (!raw) return undefined;

  let id = raw;
  try {
    id = decodeURIComponent(raw);
  } catch {
    /* keep the raw fragment if it is not valid percent-encoding */
  }
  if (!id) return undefined;

  let cancelled = false;
  let userTookOver = false;

  const scrollKeys = new Set([
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
    ' ',
  ]);
  const onWheel = () => {
    userTookOver = true;
  };
  const onTouch = () => {
    userTookOver = true;
  };
  const onKey = (event) => {
    if (scrollKeys.has(event.key)) userTookOver = true;
  };

  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('touchstart', onTouch, { passive: true });
  window.addEventListener('keydown', onKey);

  // Once the visitor scrolls on their own, stop repositioning the page.
  const align = () => {
    if (cancelled || userTookOver) return;
    const target = document.getElementById(id);
    if (target) jumpTo(target);
  };

  const onLoad = () => align();
  if (document.readyState === 'complete') {
    align();
  } else {
    window.addEventListener('load', onLoad, { once: true });
  }

  // After first paint, and again once web fonts settle (layout may shift a
  // little). `load` covers the browser's own, sometimes later, fragment jump.
  const raf = window.requestAnimationFrame(align);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(align).catch(() => {});
  }

  return () => {
    cancelled = true;
    window.cancelAnimationFrame(raf);
    window.removeEventListener('load', onLoad);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouch);
    window.removeEventListener('keydown', onKey);
  };
}

/** Smoothly scroll back to the top of the page. */
export function scrollToTop() {
  if (prefersReducedMotion()) {
    window.scrollTo({ top: 0, left: 0 });
  } else {
    if (activeTween) activeTween.kill();
    activeTween = gsap.to(window, {
      duration: 0.95,
      ease: 'power3.inOut',
      scrollTo: { y: 0, autoKill: true },
      overwrite: 'auto',
      onComplete: () => {
        activeTween = null;
      },
      onInterrupt: () => {
        activeTween = null;
      },
    });
  }
}
