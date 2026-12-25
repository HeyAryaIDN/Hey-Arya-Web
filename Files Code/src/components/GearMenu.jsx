import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { SECTION_IDS, site } from '../data/site';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useSound } from '../sound/SoundProvider';
import { scrollToSection } from '../utils/scroll';
import { Icon } from './Icons';
import { SoundToggle } from './SoundToggle';
import { Suit } from './Suit';

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                     */
/* ------------------------------------------------------------------ */

const COUNT = site.nav.length; // 4 sections
const STEP = 360 / COUNT; // 90° between options
const RADIUS_RATIO = 0.365; // orbit radius relative to stage width (matches ring groove)
const DRAG_THRESHOLD = 7; // px of movement before a press becomes a drag

const mod = (n, m) => ((n % m) + m) % m;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const normalizeDeg = (deg) => {
  let d = deg % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
};

/** Closest angle to `current` that puts `index` at the top (0°). */
const rotationForIndex = (current, index) => {
  const base = -index * STEP;
  return base + 360 * Math.round((current - base) / 360);
};

/** Which option currently sits closest to the top? */
const indexAtTop = (rotation) => mod(Math.round(-rotation / STEP), COUNT);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function buildGearPath(teeth, outerRadius, rootRadius, cx = 200, cy = 200) {
  const points = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i += 1) {
    const center = i * step - Math.PI / 2;
    const sequence = [
      [rootRadius, center - step * 0.5],
      [rootRadius, center - step * 0.31],
      [outerRadius, center - step * 0.2],
      [outerRadius, center + step * 0.2],
      [rootRadius, center + step * 0.31],
    ];
    sequence.forEach(([radius, angle]) => {
      points.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
    });
  }
  return `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;
}

const RING_PATH = buildGearPath(12, 195, 177);
const TRIGGER_PATH = buildGearPath(8, 22, 17.2, 24, 24);

/* ------------------------------------------------------------------ */
/* Decorative artwork                                                   */
/* ------------------------------------------------------------------ */

function GearTriggerArt() {
  return (
    <svg
      className="gear-trigger__art"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={TRIGGER_PATH}
        className="gear-trigger__gear"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="12.6" className="gear-trigger__hub" />
      <path
        d="M18.6 20.4h10.8M18.6 24h10.8M18.6 27.6h10.8"
        className="gear-trigger__lines"
      />
    </svg>
  );
}

function GearRingArt() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyId = `gear-body-${uid}`;
  const edgeId = `gear-edge-${uid}`;

  const ticks = Array.from({ length: 24 }, (_, i) => {
    const angle = ((i * 15 - 90) * Math.PI) / 180;
    const inner = i % 2 === 0 ? 105 : 108;
    const outer = i % 2 === 0 ? 115 : 112;
    return {
      key: i,
      x1: 200 + Math.cos(angle) * inner,
      y1: 200 + Math.sin(angle) * inner,
      x2: 200 + Math.cos(angle) * outer,
      y2: 200 + Math.sin(angle) * outer,
      strong: i % 2 === 0,
    };
  });

  const spokes = Array.from({ length: 12 }, (_, i) => {
    const angle = ((i * 30 + 15 - 90) * Math.PI) / 180;
    return {
      key: i,
      x1: 200 + Math.cos(angle) * 118,
      y1: 200 + Math.sin(angle) * 118,
      x2: 200 + Math.cos(angle) * 156,
      y2: 200 + Math.sin(angle) * 156,
    };
  });

  const rivets = Array.from({ length: 12 }, (_, i) => {
    const angle = ((i * 30 + 15 - 90) * Math.PI) / 180;
    return {
      key: i,
      cx: 200 + Math.cos(angle) * 170,
      cy: 200 + Math.sin(angle) * 170,
    };
  });

  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={bodyId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2B2F3B" />
          <stop offset="45%" stopColor="#171A23" />
          <stop offset="100%" stopColor="#0C0D13" />
        </linearGradient>
        <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4F1EA" />
          <stop offset="42%" stopColor="#9CA0AB" />
          <stop offset="68%" stopColor="#D9DBE0" />
          <stop offset="100%" stopColor="#7C808B" />
        </linearGradient>
      </defs>

      {/* Gear body + metallic edge */}
      <path
        d={RING_PATH}
        fill={`url(#${bodyId})`}
        stroke={`url(#${edgeId})`}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Dial groove where the menu bubbles orbit */}
      <circle cx="200" cy="200" r="146" fill="none" stroke="rgba(5,6,9,.55)" strokeWidth="44" />
      <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(0,0,0,.4)" strokeWidth="7" />

      {/* Rings */}
      <circle cx="200" cy="200" r="166" fill="none" stroke="rgba(197,199,206,.26)" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="159"
        fill="none"
        stroke="rgba(197,199,206,.15)"
        strokeWidth="1.6"
        strokeDasharray="2 8"
      />
      <circle cx="200" cy="200" r="110" fill="none" stroke="rgba(197,199,206,.26)" strokeWidth="1.2" />
      <circle
        cx="200"
        cy="200"
        r="101"
        fill="none"
        stroke="rgba(197,199,206,.13)"
        strokeWidth="1"
        strokeDasharray="1 6"
      />
      <circle
        cx="200"
        cy="200"
        r="121"
        fill="none"
        stroke="rgba(184,32,50,.55)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="16 174"
      />
      <circle cx="200" cy="200" r="70" fill="none" stroke="rgba(197,199,206,.14)" strokeWidth="1" />

      {/* Spokes */}
      <g stroke="rgba(197,199,206,.1)" strokeWidth="1">
        {spokes.map((line) => (
          <line key={line.key} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} />
        ))}
      </g>

      {/* Dial ticks */}
      <g strokeLinecap="round">
        {ticks.map((tick) => (
          <line
            key={tick.key}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.strong ? 'rgba(197,199,206,.45)' : 'rgba(197,199,206,.22)'}
            strokeWidth={tick.strong ? 1.4 : 1}
          />
        ))}
      </g>

      {/* Rivets */}
      <g>
        {rivets.map((rivet) => (
          <g key={rivet.key}>
            <circle cx={rivet.cx} cy={rivet.cy} r="3.2" fill="rgba(8,9,13,.8)" />
            <circle cx={rivet.cx} cy={rivet.cy} r="1.7" fill="rgba(197,199,206,.4)" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* GearMenu                                                             */
/* ------------------------------------------------------------------ */

/**
 * Mobile / small-screen navigation: a draggable gear dial.
 *
 * - The option sitting at the very top (0°) is the current selection.
 * - Drag or tap an option to rotate; the gear always snaps to the nearest
 *   valid position (multiples of 90°).
 * - SELECT (centre) navigates to the selected section.
 * - Keyboard: Arrow keys rotate the selection, Tab/Enter/Space work on the
 *   real buttons, Escape closes, and the live region announces the selection.
 */
export function GearMenu({ activeSection = 'home' }) {
  const { playClick, gearStart, gearUpdate, gearStop } = useSound();
  const isDesktop = useMediaQuery('(min-width: 900px)');

  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const openRef = useRef(false);
  const closingRef = useRef(false);
  const triggerRef = useRef(null);
  const overlayRef = useRef(null);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const selectRef = useRef(null);
  const slotsRef = useRef([]);

  const rotRef = useRef(0);
  const radiusRef = useRef(0);
  const selectedRef = useRef(0);
  const snapTweenRef = useRef(null);
  const snapSoundRef = useRef(false);
  const closeTlRef = useRef(null);
  const suppressClickRef = useRef(false);
  const afterCloseRef = useRef(null);
  const lockedOverflowRef = useRef('');

  const dragRef = useRef({
    pointerId: null,
    moved: false,
    startX: 0,
    startY: 0,
    lastAngle: 0,
    lastTime: 0,
    velocity: 0,
    soundOn: false,
    soundStopTimer: 0,
  });

  const activeLabel = site.nav[selectedIndex].label;

  /* ---------- rotation ---------- */

  const applyRotation = useCallback((rotation) => {
    rotRef.current = rotation;

    if (ringRef.current) {
      gsap.set(ringRef.current, { rotation });
    }

    const radius = radiusRef.current;
    const rad = Math.PI / 180;
    slotsRef.current.forEach((slot, index) => {
      if (!slot) return;
      const angle = index * STEP + rotation;
      gsap.set(slot, {
        x: Math.sin(angle * rad) * radius,
        y: -Math.cos(angle * rad) * radius,
      });
    });

    const nearest = indexAtTop(rotation);
    if (nearest !== selectedRef.current) {
      selectedRef.current = nearest;
      setSelectedIndex(nearest);
    }
  }, []);

  const announce = useCallback((index) => {
    const label = site.nav[index].label;
    setAnnouncement(
      `${label} is selected at the top. Press SELECT to go to ${label}.`,
    );
  }, []);

  /* ---------- snapping ---------- */

  const snapToIndex = useCallback(
    (index, { source = 'tap' } = {}) => {
      const targetIndex = mod(index, COUNT);
      const target = rotationForIndex(rotRef.current, targetIndex);

      if (snapTweenRef.current) {
        snapTweenRef.current.kill();
        snapTweenRef.current = null;
      }

      const start = rotRef.current;
      const distance = target - start;

      const finish = () => {
        snapSoundRef.current = false;
        gearStop();
        applyRotation(target);
        selectedRef.current = targetIndex;
        setSelectedIndex(targetIndex);
        announce(targetIndex);
      };

      if (Math.abs(distance) < 0.05 || prefersReducedMotion()) {
        finish();
        return;
      }

      const duration =
        source === 'drag'
          ? clamp(
              0.26 +
                (Math.abs(distance) / 360) * 0.4 +
                Math.abs(dragRef.current.velocity) / 2600,
              0.3,
              0.72,
            )
          : source === 'key'
            ? 0.46
            : 0.55;

      const proxy = { value: start };
      let lastValue = start;
      let lastTime = performance.now();

      snapTweenRef.current = gsap.to(proxy, {
        value: target,
        duration,
        ease: source === 'drag' ? 'power3.out' : 'power3.inOut',
        onUpdate: () => {
          const now = performance.now();
          const dt = Math.max(now - lastTime, 8);
          const speed = (Math.abs(proxy.value - lastValue) / dt) * 1000;
          lastValue = proxy.value;
          lastTime = now;

          applyRotation(proxy.value);

          if (speed > 10) {
            const rate = clamp(
              0.64 + Math.pow(speed / 330, 0.65) * 0.9,
              0.64,
              2.2,
            );
            if (!snapSoundRef.current) {
              snapSoundRef.current = true;
              gearStart(rate);
            } else {
              gearUpdate(rate);
            }
          }
        },
        onComplete: () => {
          snapTweenRef.current = null;
          finish();
        },
        onInterrupt: () => {
          snapTweenRef.current = null;
          snapSoundRef.current = false;
        },
      });
    },
    [announce, applyRotation, gearStart, gearStop, gearUpdate],
  );

  /* ---------- open / close ---------- */

  const openMenu = useCallback(() => {
    if (openRef.current) return;

    const knownIndex = SECTION_IDS.indexOf(activeSection);
    const nextIndex = knownIndex >= 0 ? knownIndex : 0;
    const target = rotationForIndex(rotRef.current, nextIndex);

    rotRef.current = target;
    selectedRef.current = nextIndex;
    setSelectedIndex(nextIndex);
    announce(nextIndex);

    openRef.current = true;
    closingRef.current = false;
    playClick();
    setOpen(true);
  }, [activeSection, announce, playClick]);

  const resetDrag = useCallback(() => {
    const drag = dragRef.current;
    if (drag.soundStopTimer) window.clearTimeout(drag.soundStopTimer);
    dragRef.current = {
      pointerId: null,
      moved: false,
      startX: 0,
      startY: 0,
      lastAngle: 0,
      lastTime: 0,
      velocity: 0,
      soundOn: false,
      soundStopTimer: 0,
    };
  }, []);

  const finalizeClose = useCallback(() => {
    const callback = afterCloseRef.current;
    afterCloseRef.current = null;

    // Restore page scrolling before running any navigation callback.
    document.body.style.overflow = lockedOverflowRef.current;

    closeTlRef.current = null;
    closingRef.current = false;
    openRef.current = false;
    snapSoundRef.current = false;
    gearStop();
    setOpen(false);
    if (callback) callback();
  }, [gearStop]);

  const closeMenu = useCallback(
    ({ restoreFocus = true, then = null } = {}) => {
      if (!openRef.current || closingRef.current) return;

      resetDrag();
      if (snapTweenRef.current) {
        snapTweenRef.current.kill();
        snapTweenRef.current = null;
      }
      snapSoundRef.current = false;
      gearStop();
      setIsDragging(false);

      const trigger = triggerRef.current;
      afterCloseRef.current = () => {
        if (then) then();
        else if (restoreFocus && trigger) trigger.focus({ preventScroll: true });
      };

      const overlay = overlayRef.current;
      if (!overlay || prefersReducedMotion()) {
        finalizeClose();
        return;
      }

      closingRef.current = true;
      const tl = gsap.timeline({ onComplete: finalizeClose });
      closeTlRef.current = tl;

      tl.to(
        overlay.querySelector('.gear-stage'),
        { scale: 0.82, autoAlpha: 0, duration: 0.24, ease: 'power2.in' },
        0,
      )
        .to(
          overlay.querySelector('.gear-overlay__backdrop'),
          { autoAlpha: 0, duration: 0.26, ease: 'power2.in' },
          0,
        )
        .to(
          [
            overlay.querySelector('.gear-overlay__close'),
            overlay.querySelector('.gear-overlay__sound'),
            overlay.querySelector('.gear-hint'),
          ],
          { autoAlpha: 0, duration: 0.16, ease: 'power1.in' },
          0,
        );
    },
    [finalizeClose, gearStop, resetDrag],
  );

  /* ---------- effects ---------- */

  // Lock page scroll while the overlay is open.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    lockedOverflowRef.current = previous;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = lockedOverflowRef.current || previous;
    };
  }, [open]);

  // Auto-close if the viewport grows into desktop layout.
  useEffect(() => {
    if (!isDesktop || !openRef.current) return;
    resetDrag();
    if (snapTweenRef.current) {
      snapTweenRef.current.kill();
      snapTweenRef.current = null;
    }
    afterCloseRef.current = null;
    finalizeClose();
  }, [isDesktop, finalizeClose, resetDrag]);

  // Position the orbiting options and the ring as soon as the overlay mounts.
  useLayoutEffect(() => {
    if (!open) return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      radiusRef.current = rect.width * RADIUS_RATIO;
      applyRotation(rotRef.current);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [open, applyRotation]);

  // Entrance animation + initial focus.
  useGSAP(
    () => {
      if (!open) return undefined;
      const overlay = overlayRef.current;
      if (!overlay) return undefined;

      const q = gsap.utils.selector(overlay);
      const reduce = prefersReducedMotion();

      if (!reduce) {
        gsap.set(q('.gear-hint'), { autoAlpha: 0, y: 10 });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          q('.gear-overlay__backdrop'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.32, ease: 'power2.out' },
          0,
        )
          .fromTo(
            q('.gear-stage'),
            { scale: 0.72, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.52 },
            0.03,
          )
          .fromTo(
            [q('.gear-overlay__close')[0], q('.gear-overlay__sound')[0]],
            { autoAlpha: 0, y: -8 },
            { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.05 },
            0.16,
          )
          .fromTo(
            q('.gear-option'),
            { scale: 0.35, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.4,
              stagger: 0.055,
              clearProps: 'transform,opacity,visibility',
            },
            0.16,
          )
          .fromTo(
            selectRef.current,
            { scale: 0.5, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.44,
              clearProps: 'transform,opacity,visibility',
            },
            0.2,
          )
          .to(q('.gear-hint'), { autoAlpha: 1, y: 0, duration: 0.38 }, 0.32);
      }

      // Move focus to SELECT once its entrance tween has made it visible.
      // (Focusing during `autoAlpha: 0` silently fails because the button
      // is `visibility: hidden` until the tween starts at 0.2s.)
      const focusSelect = () => {
        if (openRef.current && selectRef.current) {
          selectRef.current.focus({ preventScroll: true });
        }
      };

      if (reduce) {
        const focusTimer = window.setTimeout(focusSelect, 0);
        return () => window.clearTimeout(focusTimer);
      }

      const focusCall = gsap.delayedCall(0.28, focusSelect);
      return () => focusCall.kill();
    },
    { dependencies: [open], scope: overlayRef, revertOnUpdate: false },
  );

  // Window-level drag listeners (active only while a pointer press is tracked).
  useEffect(() => {
    const getAngle = (clientX, clientY) => {
      const stage = stageRef.current;
      if (!stage) return 0;
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
    };

    const onPointerMove = (event) => {
      const drag = dragRef.current;
      if (drag.pointerId === null || event.pointerId !== drag.pointerId) return;
      if (!openRef.current || closingRef.current) return;

      if (!drag.moved) {
        const distance = Math.hypot(
          event.clientX - drag.startX,
          event.clientY - drag.startY,
        );
        if (distance < DRAG_THRESHOLD) return;
        drag.moved = true;
        setIsDragging(true);
        drag.lastAngle = getAngle(event.clientX, event.clientY);
        drag.lastTime = performance.now();
        drag.velocity = 0;
      }

      const now = performance.now();
      const angle = getAngle(event.clientX, event.clientY);
      const delta = normalizeDeg(angle - drag.lastAngle);
      const dt = Math.max(now - drag.lastTime, 8);
      drag.lastAngle = angle;
      drag.lastTime = now;

      const instantVelocity = (delta / dt) * 1000;
      drag.velocity = drag.velocity * 0.62 + instantVelocity * 0.38;

      applyRotation(rotRef.current + delta);

      const speed = Math.abs(drag.velocity);
      if (speed > 5) {
        const rate = clamp(
          0.62 + Math.pow(speed / 280, 0.65) * 0.95,
          0.62,
          2.35,
        );
        if (!drag.soundOn) {
          drag.soundOn = true;
          gearStart(rate);
        } else {
          gearUpdate(rate);
        }
      }

      // Stop the sound quickly if the pointer stops moving mid-drag.
      if (drag.soundStopTimer) window.clearTimeout(drag.soundStopTimer);
      drag.soundStopTimer = window.setTimeout(() => {
        if (dragRef.current.soundOn) {
          dragRef.current.soundOn = false;
          gearStop();
        }
      }, 120);
    };

    const finishPointer = (event) => {
      const drag = dragRef.current;
      if (drag.pointerId === null) return;
      if (event && event.pointerId !== drag.pointerId) return;

      const wasMoved = drag.moved;
      const velocity = drag.velocity;

      if (drag.soundStopTimer) window.clearTimeout(drag.soundStopTimer);
      drag.pointerId = null;
      drag.moved = false;
      drag.soundOn = false;
      drag.soundStopTimer = 0;
      setIsDragging(false);

      if (!wasMoved) return;

      // A drag should never count as a click on the control it started on.
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 90);

      if (event && event.type === 'pointercancel') {
        drag.velocity = 0;
        snapToIndex(indexAtTop(rotRef.current), { source: 'drag' });
        return;
      }

      // Small velocity projection feels natural without flying past options.
      const projected = rotRef.current + clamp(velocity * 0.09, -72, 72);
      drag.velocity = velocity;
      snapToIndex(indexAtTop(projected), { source: 'drag' });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', finishPointer);
    window.addEventListener('pointercancel', finishPointer);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishPointer);
      window.removeEventListener('pointercancel', finishPointer);
    };
  }, [applyRotation, gearStart, gearStop, gearUpdate, snapToIndex]);

  // Final cleanup on unmount.
  useEffect(
    () => () => {
      resetDrag();
      if (snapTweenRef.current) snapTweenRef.current.kill();
      if (closeTlRef.current) closeTlRef.current.kill();
      gearStop();
      document.body.style.overflow = lockedOverflowRef.current || '';
    },
    [gearStop, resetDrag],
  );

  /* ---------- interaction handlers ---------- */

  const handleStagePointerDown = (event) => {
    if (!openRef.current || closingRef.current) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (dragRef.current.pointerId !== null) return;
    if (event.target.closest('.gear-select')) return;

    const stage = stageRef.current;
    if (!stage) return;

    // Grabbing the gear mid-snap takes over the rotation immediately.
    if (snapTweenRef.current) {
      snapTweenRef.current.kill();
      snapTweenRef.current = null;
    }
    if (snapSoundRef.current) {
      snapSoundRef.current = false;
      gearStop();
    }

    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;

    dragRef.current = {
      pointerId: event.pointerId,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      lastAngle: angle,
      lastTime: performance.now(),
      velocity: 0,
      soundOn: false,
      soundStopTimer: 0,
    };
  };

  const handleClickCapture = (event) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleOptionClick = (index) => {
    if (closingRef.current) return;
    playClick();

    if (index === selectedRef.current) {
      const button = slotsRef.current[index]?.querySelector('.gear-option');
      if (button && !prefersReducedMotion()) {
        gsap.fromTo(
          button,
          { scale: 1 },
          {
            scale: 0.9,
            duration: 0.12,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
        );
      }
      announce(index);
      return;
    }

    snapToIndex(index, { source: 'tap' });
  };

  const handleSelect = () => {
    if (!openRef.current || closingRef.current) return;
    playClick();
    const id = site.nav[selectedRef.current].id;
    closeMenu({ then: () => scrollToSection(id) });
  };

  const handleCloseClick = () => {
    if (closingRef.current) return;
    playClick();
    closeMenu();
  };

  const handleBackdropClick = () => {
    if (closingRef.current) return;
    playClick();
    closeMenu();
  };

  const stepSelection = (direction) => {
    if (!openRef.current || closingRef.current) return;
    const targetIndex = mod(selectedRef.current + direction, COUNT);
    snapToIndex(targetIndex, { source: 'key' });
  };

  const handleOverlayKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      stepSelection(1);
      return;
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      stepSelection(-1);
      return;
    }

    if (event.key === 'Tab' && overlayRef.current) {
      const focusables = Array.from(
        overlayRef.current.querySelectorAll('button:not([disabled])'),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !overlayRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  /* ---------- render ---------- */

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="gear-trigger"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openMenu}
      >
        <GearTriggerArt />
      </button>

      {open && (
        <div
          id="gear-navigation"
          className="gear-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onKeyDown={handleOverlayKeyDown}
          onClickCapture={handleClickCapture}
        >
          <div
            className="gear-overlay__backdrop"
            onClick={handleBackdropClick}
            aria-hidden="true"
          />

          <SoundToggle className="gear-overlay__sound" showText />

          <button
            type="button"
            className="gear-overlay__close"
            onClick={handleCloseClick}
            aria-label="Close navigation menu"
          >
            <Icon name="close" size={22} />
          </button>

          <div className="gear-overlay__content">
            <div
              ref={stageRef}
              className={`gear-stage${isDragging ? ' is-dragging' : ''}`}
              onPointerDown={handleStagePointerDown}
            >
              <div className="gear-ring" ref={ringRef} aria-hidden="true">
                <GearRingArt />
              </div>

              <div className="gear-options">
                {site.nav.map((item, index) => (
                  <div
                    key={item.id}
                    className="gear-option-slot"
                    ref={(el) => {
                      slotsRef.current[index] = el;
                    }}
                  >
                    <button
                      type="button"
                      className={`gear-option${selectedIndex === index ? ' is-selected' : ''}`}
                      onClick={() => handleOptionClick(index)}
                      aria-pressed={selectedIndex === index}
                    >
                      <Suit name={item.suit} className="gear-option__suit" />
                      <span className="gear-option__label">{item.label}</span>
                    </button>
                  </div>
                ))}
              </div>

              <button
                ref={selectRef}
                type="button"
                className="gear-select"
                onClick={handleSelect}
                aria-label={`Select ${activeLabel} section`}
              >
                <span className="gear-select__main">SELECT</span>
                <span className="gear-select__dest" aria-hidden="true">
                  {activeLabel}
                </span>
              </button>
            </div>

            <p className="gear-hint">
              <span>Drag or tap an option to rotate</span>
              <span className="gear-hint__sep" aria-hidden="true">
                ·
              </span>
              <span>
                press SELECT to open <strong>{activeLabel}</strong>
              </span>
            </p>
          </div>

          <div
            className="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {announcement}
          </div>
        </div>
      )}
    </>
  );
}
