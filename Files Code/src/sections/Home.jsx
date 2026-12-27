import { useId, useRef, useState } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { Icon } from '../components/Icons';
import { RoyalCharacter } from '../components/RoyalCharacters';
import { Suit, getSuitGlyph } from '../components/Suit';
import { home } from '../data/home';
import { useSound } from '../sound/SoundProvider';
import { scrollToSection } from '../utils/scroll';

/* ------------------------------------------------------------------ */
/* Lanyard hardware: metal strap clamp + swivel + lobster hook         */
/* ------------------------------------------------------------------ */

function LanyardClip() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const metal = `clip-metal-${uid}`;
  return (
    <svg
      className="id-clip__art"
      viewBox="0 0 44 64"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7F4EE" />
          <stop offset="0.32" stopColor="#C5C7CE" />
          <stop offset="0.55" stopColor="#6C717C" />
          <stop offset="0.78" stopColor="#DADBE0" />
          <stop offset="1" stopColor="#7A7E89" />
        </linearGradient>
      </defs>
      {/* Strap clamp */}
      <rect
        x="11"
        y="0"
        width="22"
        height="13"
        rx="3"
        fill={`url(#${metal})`}
      />
      <rect x="14" y="3" width="16" height="2.2" rx="1.1" fill="#3A3E48" />
      <rect x="14" y="7.4" width="16" height="2.2" rx="1.1" fill="#3A3E48" />
      {/* Swivel */}
      <rect
        x="16"
        y="12"
        width="12"
        height="12"
        rx="3.2"
        fill={`url(#${metal})`}
        stroke="#20242d"
        strokeWidth="1"
      />
      <circle cx="22" cy="18" r="2.1" fill="#171A22" />
      {/* Lobster hook */}
      <path
        d="M22 24v7"
        stroke={`url(#${metal})`}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M22 31c-5.6 0-9.6 4-9.6 9.4V45c0 9.2 4.6 14.4 9.6 14.4s9.6-5.2 9.6-14.4v-4.6c0-5.4-4-9.4-9.6-9.4Z"
        fill="none"
        stroke={`url(#${metal})`}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M31.6 40.5v4.4c0 4.6-1.5 8.4-4 10.8"
        fill="none"
        stroke="rgba(8,9,13,.55)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Circular authenticity seal                                          */
/* ------------------------------------------------------------------ */

function CardSeal() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const pathId = `seal-path-${uid}`;
  const gradId = `seal-grad-${uid}`;
  return (
    <div className="id-seal" aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">
        <defs>
          <path
            id={pathId}
            d="M50,50 m-35.5,0 a35.5,35.5 0 1,1 71,0 a35.5,35.5 0 1,1 -71,0"
          />
          <radialGradient id={gradId} cx="35%" cy="28%" r="80%">
            <stop offset="0" stopColor="#D23548" />
            <stop offset="0.55" stopColor="#B82032" />
            <stop offset="1" stopColor="#6E1725" />
          </radialGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="48"
          fill={`url(#${gradId})`}
          stroke="rgba(244,241,234,.55)"
          strokeWidth="1.2"
        />
        <circle
          cx="50"
          cy="50"
          r="43.5"
          fill="none"
          stroke="rgba(244,241,234,.5)"
          strokeWidth="0.8"
          strokeDasharray="1.6 2.6"
        />
        <text
          fill="#F7F4EE"
          fontFamily="Manrope, sans-serif"
          fontSize="8.1"
          fontWeight="700"
          letterSpacing="1.9"
        >
          <textPath href={`#${pathId}`} startOffset="0">
            HEY ARYA • PORTFOLIO • NO. 01 •
          </textPath>
        </text>
        <text
          x="50"
          y="63"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="36"
          fontWeight="700"
          fill="#F7F4EE"
        >
          A
        </text>
        <path d="M50 67 53.2 71.2 50 75.4 46.8 71.2Z" fill="#F7F4EE" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* EMV-style metallic chip                                             */
/* ------------------------------------------------------------------ */

function CardChip() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const metal = `chip-metal-${uid}`;
  return (
    <svg
      className="id-chip"
      viewBox="0 0 44 34"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2EAD3" />
          <stop offset="0.35" stopColor="#C9BE9C" />
          <stop offset="0.62" stopColor="#8D8468" />
          <stop offset="0.85" stopColor="#E4D8B6" />
          <stop offset="1" stopColor="#9C9175" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="42"
        height="32"
        rx="7"
        fill={`url(#${metal})`}
        stroke="rgba(15,15,20,.55)"
        strokeWidth="1.4"
      />
      <path
        d="M1 12.4h12.6M1 21.6h12.6M30.4 12.4H43M30.4 21.6H43M13.6 1v32M30.4 1v32M13.6 17h16.8"
        fill="none"
        stroke="rgba(28,26,20,.55)"
        strokeWidth="1.2"
      />
      <rect
        x="15.5"
        y="11.4"
        width="13"
        height="11.2"
        rx="3"
        fill="none"
        stroke="rgba(28,26,20,.5)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Flip control (one inside each face; hidden face is inert)           */
/* ------------------------------------------------------------------ */

function FlipButton({ onFlip, flipped }) {
  return (
    <button
      type="button"
      className="id-card__flip"
      data-no-drag
      onClick={onFlip}
      aria-label={
        flipped
          ? 'Flip ID card back to the front'
          : 'Flip ID card to the Ace of Spades King Portrait back'
      }
      title={
        flipped ? 'Show ID card front' : 'Show Ace of Spades King Portrait back'
      }
    >
      <Icon name="rotate" size={14} />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* ID badge front — preserved contents + uncropped portrait            */
/* ------------------------------------------------------------------ */

function IdCardFront({ data, profile, flipped, onFlip, slotRef }) {
  const caption = data.photoCaption ?? 'Visual Storyteller';
  return (
    <div
      className="id-card id-card--front"
      inert={flipped ? true : undefined}
    >
      <div className="id-card__sheen" aria-hidden="true" />

      <div className="id-card__slot" aria-hidden="true" ref={slotRef}>
        <span />
      </div>

      <span className="id-card__index id-card__index--tl" aria-hidden="true">
        {data.cornerRank}
        <Suit name={data.cornerSuit} />
      </span>
      <span className="id-card__index id-card__index--br" aria-hidden="true">
        {data.cornerRank}
        <Suit name={data.cornerSuit} />
      </span>

      <header className="id-card__head">
        <span className="id-card__brand">{data.brand}</span>
        <span className="id-card__series">{data.series}</span>
      </header>

      <figure className="id-card__photo">
        <div className="id-card__photo-frame">
          <div className="id-card__photo-backdrop" aria-hidden="true">
            <img
              className="id-card__photo-blur"
              src={profile.src}
              alt=""
              width="600"
              height="800"
              decoding="async"
              draggable={false}
            />
          </div>
          <div className="id-card__photo-portrait">
            <img
              className="id-card__photo-img"
              src={profile.src}
              srcSet={profile.srcSet}
              sizes={profile.sizes}
              alt={profile.alt}
              width="600"
              height="800"
              decoding="async"
              fetchPriority="high"
              draggable={false}
            />
          </div>
          <span className="id-card__photo-shade" aria-hidden="true" />
        </div>
        <CardChip />
        <figcaption className="id-card__photo-caption">
          <Suit name="heart" className="id-card__caption-suit" />
          <span>{caption}</span>
        </figcaption>
        <CardSeal />
      </figure>

      <div className="id-card__body">
        <p className="id-card__name">{data.name}</p>
        <p className="id-card__role">{data.role}</p>
        <div className="id-card__specialties">
          {data.specialties.map((item) => (
            <span className="chip" key={item}>
              <span className="id-card__pip" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <footer className="id-card__foot">
        <span>{data.footerLeft}</span>
        <span className="id-card__barcode" aria-hidden="true">
          {Array.from({ length: 26 }).map((_, index) => (
            <i key={index} />
          ))}
        </span>
      </footer>

      <FlipButton onFlip={onFlip} flipped={flipped} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ID badge back — Ace of Spades King Portrait                          */
/* ------------------------------------------------------------------ */

function IdCardBack({ backImage, flipped, onFlip }) {
  return (
    <div
      className="id-card id-card--back"
      inert={!flipped ? true : undefined}
    >
      <img
        className="id-back__img"
        src={backImage.src}
        alt={backImage.alt}
        width="1024"
        height="1536"
        decoding="async"
        draggable={false}
      />
      <FlipButton onFlip={onFlip} flipped={flipped} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home / hero section                                                 */
/* ------------------------------------------------------------------ */

export function Home() {
  const { playClick } = useSound();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const pivotRef = useRef(null);
  const flipRef = useRef(null);
  const clipRef = useRef(null);
  const probeRef = useRef(null);
  const slotRef = useRef(null);
  const ribbonRef = useRef(null);
  const glossRef = useRef(null);
  const stitchARef = useRef(null);
  const stitchBRef = useRef(null);
  const centerPathRef = useRef(null);
  const focusAfterFlipRef = useRef(false);

  const [flipped, setFlipped] = useState(false);

  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ribbonGradientId = `lanyard-ribbon-${uid}`;
  const centerPathId = `lanyard-center-${uid}`;
  const { lanyard } = home;
  const glyphMain = getSuitGlyph(lanyard.suit);
  const glyphAlt = getSuitGlyph('heart');
  const printText = Array.from(
    { length: lanyard.repeat * 2 },
    (_, index) => `${lanyard.text} ${index % 2 === 0 ? glyphMain : glyphAlt}`,
  ).join('  ');

  const handleFlip = () => {
    focusAfterFlipRef.current = Boolean(
      document.activeElement &&
        document.activeElement.classList &&
        document.activeElement.classList.contains('id-card__flip'),
    );
    playClick();
    setFlipped((value) => !value);
  };

  /* Entrance choreography for the copy (once per mount) */
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const q = gsap.utils.selector(rootRef);
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.08,
      });

      gsap.set(q('[data-hero-stagger]'), { autoAlpha: 0, y: 30 });
      gsap.set(q('.hero__title-line'), { autoAlpha: 0, y: 44 });
      gsap.set(q('.hero__scroll'), { autoAlpha: 0 });

      tl.to(q('.hero__eyebrow'), { autoAlpha: 1, y: 0, duration: 0.7 }, 0.05)
        .to(
          q('.hero__title-line'),
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power4.out',
          },
          0.12,
        )
        .to(
          q('[data-hero-stagger]'),
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
          },
          0.42,
        )
        .to(q('.hero__scroll'), { autoAlpha: 1, duration: 0.6 }, 1.2)
        .to(
          q('.hero__scroll-line'),
          {
            scaleY: 0.15,
            transformOrigin: '50% 100%',
            duration: 1.5,
            ease: 'power2.inOut',
            repeat: -1,
            yoyo: true,
          },
          1.9,
        );
    },
    { scope: rootRef },
  );

  /* 3D card flip — independent of the lanyard physics */
  useGSAP(
    () => {
      const card = flipRef.current;
      if (!card) return undefined;

      const shouldRefocus = focusAfterFlipRef.current;
      focusAfterFlipRef.current = false;

      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (reduced) {
        gsap.set(card, {
          rotationY: flipped ? 180 : 0,
          force3D: true,
        });
      } else {
        gsap.to(card, {
          rotationY: flipped ? 180 : 0,
          duration: 0.86,
          ease: 'power3.inOut',
          overwrite: 'auto',
          force3D: true,
        });
      }

      // Keep keyboard focus on the visible face's flip control.
      if (shouldRefocus) {
        const onCard = card.querySelector(
          flipped
            ? '.id-card--back .id-card__flip'
            : '.id-card--front .id-card__flip',
        );
        if (onCard instanceof HTMLElement) {
          onCard.focus({ preventScroll: true });
        }
      }

      return undefined;
    },
    { dependencies: [flipped], scope: rootRef },
  );

  /* Lanyard + ID card physics: drop, drag, stretch, swing and settle */
  useGSAP(
    () => {
      const section = rootRef.current;
      const stage = stageRef.current;
      const pivot = pivotRef.current;
      const flip = flipRef.current;
      const clip = clipRef.current;
      const probe = probeRef.current;
      const slot = slotRef.current;
      const ribbon = ribbonRef.current;
      const gloss = glossRef.current;
      const stitchA = stitchARef.current;
      const stitchB = stitchBRef.current;
      const centerPath = centerPathRef.current;

      if (
        !section ||
        !stage ||
        !pivot ||
        !flip ||
        !clip ||
        !probe ||
        !slot ||
        !ribbon ||
        !gloss ||
        !stitchA ||
        !stitchB ||
        !centerPath
      ) {
        return undefined;
      }

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const TAU = Math.PI * 2;
      const DEG = Math.PI / 180;
      const PARAMS = {
        gravity: 3800,
        springK: 300,
        radialDamp: 16,
        tensionCap: 3.0,
        linearDamp: 0.7,
        angularDamp: 1.45,
        inertiaK: 1.15,
        stretch: 1.5,
        maxAngle: 68 * DEG,
        dragK: 420,
        dragC: 42,
        windScale: 0.1,
        clipLen: 54,
        ribbonHalf: 17,
      };

      const geo = {
        w: 0,
        h: 0,
        pivotY: 15,
        d: 0,
        inertia: 1,
        L0: 200,
        springRest: 192,
        maxLen: 300,
        stageLeft: 0,
        vw: 1440,
        pad: 8,
      };

      let cx = 0;
      let cy = 0;
      let vx = 0;
      let vy = 0;
      let th = 0;
      let om = 0;
      let bow = 0;
      let wind = 0;
      let windTarget = 0;
      let drag = null;
      let initialized = false;

      const setPivotX = gsap.quickSetter(pivot, 'x', 'px');
      const setPivotY = gsap.quickSetter(pivot, 'y', 'px');
      const setPivotRot = gsap.quickSetter(pivot, 'rotation', 'deg');
      const setClipX = gsap.quickSetter(clip, 'x', 'px');
      const setClipY = gsap.quickSetter(clip, 'y', 'px');
      const setClipRot = gsap.quickSetter(clip, 'rotation', 'deg');

      gsap.set(clip, { transformOrigin: '50% 0%' });

      const getPivot = () => [
        cx + geo.d * Math.sin(th),
        cy - geo.d * Math.cos(th),
      ];

      const setRestState = () => {
        th = 0;
        om = 0;
        vx = 0;
        vy = 0;
        bow = 0;
        wind = 0;
        windTarget = 0;
        cx = 0;
        cy = geo.L0 + geo.d;
      };

      const setDropState = () => {
        th = -15 * DEG;
        om = 0;
        vx = 0;
        vy = 0;
        bow = 0;
        wind = 0;
        windTarget = 0;
        let startX = Math.min(17, geo.w * 0.05);
        let startPy = Math.max(16, Math.min(27, geo.h * 0.06));
        const b = boundsFor(th);
        startX = Math.min(b.maxX, Math.max(b.minX, startX));
        startPy = Math.max(b.minY, startPy);
        cx = startX - geo.d * Math.sin(th);
        cy = startPy + geo.d * Math.cos(th);
      };

      const readGeometry = () => {
        const styles = window.getComputedStyle(pivot);
        const w = parseFloat(styles.width) || pivot.offsetWidth || 262;
        const h =
          parseFloat(styles.height) || pivot.offsetHeight || w * 1.4;
        const measuredSlot = slot.offsetTop + slot.offsetHeight / 2;
        const pivotY = measuredSlot > 0 ? measuredSlot : 15;
        const probeH = probe.getBoundingClientRect().height || 160;
        const L0 = probeH + 29 + pivotY;

        geo.w = w;
        geo.h = h;
        geo.pivotY = pivotY;
        geo.d = h / 2 - pivotY;
        geo.inertia = ((w * w + h * h) / 12) * PARAMS.inertiaK;
        geo.L0 = L0;
        geo.springRest = L0 - PARAMS.gravity / PARAMS.springK;
        geo.maxLen = L0 * PARAMS.stretch;

        const sr = stage.getBoundingClientRect();
        geo.stageLeft = sr.left;
        geo.vw = window.innerWidth;
        geo.pad = 8;

        gsap.set(pivot, { transformOrigin: `50% ${pivotY}px` });
      };

      // Keep the whole rotated card inside the viewport (horizontal walls and
      // the top edge). The card can never be lost off-screen while dragging.
      const boundsFor = (angle) => {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const hw = geo.w / 2;
        const yTop = -geo.pivotY;
        const yBot = geo.h - geo.pivotY;
        const x1 = hw * cos - yTop * sin;
        const x2 = hw * cos - yBot * sin;
        const x3 = -hw * cos - yTop * sin;
        const x4 = -hw * cos - yBot * sin;
        const y1 = hw * sin + yTop * cos;
        const y2 = hw * sin + yBot * cos;
        const y3 = -hw * sin + yTop * cos;
        const y4 = -hw * sin + yBot * cos;
        return {
          minX: geo.pad - Math.min(x1, x2, x3, x4) - geo.stageLeft,
          maxX:
            geo.vw - geo.pad - Math.max(x1, x2, x3, x4) - geo.stageLeft,
          minY: geo.pad - Math.min(y1, y2, y3, y4),
        };
      };

      const clampToBounds = () => {
        let p = getPivot();
        const dist = Math.hypot(p[0], p[1]);
        if (dist > geo.maxLen) {
          const scale = geo.maxLen / dist;
          const npx = p[0] * scale;
          const npy = p[1] * scale;
          cx = npx - geo.d * Math.sin(th);
          cy = npy + geo.d * Math.cos(th);
        }
        p = getPivot();
        const b = boundsFor(th);
        let dx = 0;
        let dy = 0;
        if (p[0] < b.minX) dx = b.minX - p[0];
        else if (p[0] > b.maxX) dx = b.maxX - p[0];
        if (p[1] < b.minY) dy = b.minY - p[1];
        if (dx !== 0 || dy !== 0) {
          cx += dx;
          cy += dy;
          if (dx > 0 && vx < 0) vx = 0;
          if (dx < 0 && vx > 0) vx = 0;
          if (dy > 0 && vy < 0) vy = 0;
        }
      };

      const drawLanyard = (sx, sy, ux, uy) => {
        const half = PARAMS.ribbonHalf;
        const nx = -uy;
        const ny = ux;
        const ctrlX = sx / 2 + nx * bow * 2;
        const ctrlY = sy / 2 + ny * bow * 2;
        const samples = 14;
        const left = [];
        const right = [];
        const stitchLeft = [];
        const stitchRight = [];
        const glossPoints = [];

        for (let i = 0; i <= samples; i += 1) {
          const t = i / samples;
          const mt = 1 - t;
          const bx = 2 * mt * t * ctrlX + t * t * sx;
          const by = 2 * mt * t * ctrlY + t * t * sy;
          let tx = 2 * mt * ctrlX + 2 * t * (sx - ctrlX);
          let ty = 2 * mt * ctrlY + 2 * t * (sy - ctrlY);
          const len = Math.hypot(tx, ty);
          if (len < 0.0001) {
            tx = ux;
            ty = uy;
          } else {
            tx /= len;
            ty /= len;
          }
          const lnx = -ty;
          const lny = tx;
          const ox = (offset) => (bx + lnx * offset).toFixed(1);
          const oy = (offset) => (by + lny * offset).toFixed(1);
          left.push(`${ox(half)} ${oy(half)}`);
          right.push(`${ox(-half)} ${oy(-half)}`);
          const inset = half - 4;
          stitchLeft.push(`${ox(inset)} ${oy(inset)}`);
          stitchRight.push(`${ox(-inset)} ${oy(-inset)}`);
          glossPoints.push(`${ox(-7)} ${oy(-7)}`);
        }

        ribbon.setAttribute(
          'd',
          `M${left.join('L')}L${right.reverse().join('L')}Z`,
        );
        centerPath.setAttribute(
          'd',
          `M0 0Q${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)}`,
        );
        stitchA.setAttribute('d', `M${stitchLeft.join('L')}`);
        stitchB.setAttribute('d', `M${stitchRight.join('L')}`);
        gloss.setAttribute('d', `M${glossPoints.join('L')}`);
      };

      const renderFrame = () => {
        const sin = Math.sin(th);
        const cos = Math.cos(th);
        const px = cx + geo.d * sin;
        const py = cy - geo.d * cos;

        setPivotX(px - geo.w / 2);
        setPivotY(py - geo.pivotY);
        setPivotRot(th / DEG);

        const dist = Math.hypot(px, py);
        const ux = dist > 0.0001 ? px / dist : 0;
        const uy = dist > 0.0001 ? py / dist : 1;
        const sx = px - ux * PARAMS.clipLen;
        const sy = py - uy * PARAMS.clipLen;

        setClipX(sx - 20);
        setClipY(sy);
        setClipRot(Math.atan2(-ux, uy) / DEG);

        drawLanyard(sx, sy, ux, uy);
      };

      const stepPhysics = (h, time) => {
        const sin = Math.sin(th);
        const cos = Math.cos(th);
        const rPx = geo.d * sin;
        const rPy = -geo.d * cos;
        const ppx = cx + rPx;
        const ppy = cy + rPy;
        const dist = Math.hypot(ppx, ppy) || 0.0001;
        const ux = ppx / dist;
        const uy = ppy / dist;

        let fx = 0;
        let fy = PARAMS.gravity;
        let torque = 0;

        if (dist > geo.springRest) {
          const extension = dist - geo.springRest;
          const vPx = vx - om * rPy;
          const vPy = vy + om * rPx;
          const vRadial = vPx * ux + vPy * uy;
          let tension = PARAMS.springK * extension + PARAMS.radialDamp * vRadial;
          if (tension < 0) tension = 0;
          const maxTension = PARAMS.tensionCap * PARAMS.gravity;
          if (tension > maxTension) tension = maxTension;
          fx -= ux * tension;
          fy -= uy * tension;
          torque += rPx * (-uy * tension) - rPy * (-ux * tension);
        }

        if (drag) {
          const grabCos = Math.cos(th);
          const grabSin = Math.sin(th);
          const rGx = drag.grabX * grabCos - drag.grabY * grabSin;
          const rGy = drag.grabX * grabSin + drag.grabY * grabCos;
          const gx = cx + rGx;
          const gy = cy + rGy;
          const vGx = vx - om * rGy;
          const vGy = vy + om * rGx;
          const fdx = PARAMS.dragK * (drag.targetX - gx) - PARAMS.dragC * vGx;
          const fdy = PARAMS.dragK * (drag.targetY - gy) - PARAMS.dragC * vGy;
          fx += fdx;
          fy += fdy;
          torque += rGx * fdy - rGy * fdx;
        } else {
          // Responsive breeze: pointer position plus a faint ambient drift.
          const breeze =
            wind +
            (Math.sin(time * 1.05) * 0.02 +
              Math.sin(time * 0.54 + 1.3) * 0.009) *
              PARAMS.gravity;
          fx += breeze;
          torque += -(-geo.h * 0.22 * cos) * breeze;
        }

        vx += fx * h;
        vy += fy * h;
        om += (torque / geo.inertia) * h;

        const linDamp = Math.exp(-PARAMS.linearDamp * h);
        const angDamp = Math.exp(-PARAMS.angularDamp * h);
        vx *= linDamp;
        vy *= linDamp;
        om *= angDamp;

        cx += vx * h;
        cy += vy * h;
        th += om * h;

        // Elastic limit of the lanyard.
        let sin2 = Math.sin(th);
        let cos2 = Math.cos(th);
        let rP2x = geo.d * sin2;
        let rP2y = -geo.d * cos2;
        let p2x = cx + rP2x;
        let p2y = cy + rP2y;
        const dist2 = Math.hypot(p2x, p2y) || 0.0001;
        if (dist2 > geo.maxLen) {
          const over = dist2 - geo.maxLen;
          const nx = p2x / dist2;
          const ny = p2y / dist2;
          cx -= nx * over;
          cy -= ny * over;
          const vPx = vx - om * rP2y;
          const vPy = vy + om * rP2x;
          const vRadial = vPx * nx + vPy * ny;
          if (vRadial > 0) {
            vx -= nx * vRadial;
            vy -= ny * vRadial;
          }
        }

        // Card cannot spin past a natural tilt around the clip.
        if (th > PARAMS.maxAngle) {
          th = PARAMS.maxAngle;
          if (om > 0) om *= -0.12;
        } else if (th < -PARAMS.maxAngle) {
          th = -PARAMS.maxAngle;
          if (om < 0) om *= -0.12;
        }

        // Keep the whole card inside the viewport and below the top edge.
        sin2 = Math.sin(th);
        cos2 = Math.cos(th);
        p2x = cx + geo.d * sin2;
        p2y = cy - geo.d * cos2;
        const b = boundsFor(th);
        let dxb = 0;
        let dyb = 0;
        if (p2x < b.minX) dxb = b.minX - p2x;
        else if (p2x > b.maxX) dxb = b.maxX - p2x;
        if (p2y < b.minY) dyb = b.minY - p2y;
        if (dxb !== 0 || dyb !== 0) {
          cx += dxb;
          cy += dyb;
          if (dxb > 0 && vx < 0) vx = 0;
          if (dxb < 0 && vx > 0) vx = 0;
          if (dyb > 0 && vy < 0) vy = 0;
        }
      };

      const tick = (time, deltaTime) => {
        const dt = Math.min(
          0.05,
          Math.max(0.001, (deltaTime || 16.667) / 1000),
        );
        wind += (windTarget - wind) * (1 - Math.exp(-dt * 3));
        const steps = Math.max(1, Math.min(6, Math.ceil(dt / (1 / 120))));
        const h = dt / steps;
        for (let i = 0; i < steps; i += 1) {
          stepPhysics(h, time + i * h);
        }

        // Flexible ribbon: trails velocity and bows when slack.
        const sin = Math.sin(th);
        const cos = Math.cos(th);
        const rPx = geo.d * sin;
        const rPy = -geo.d * cos;
        const px = cx + rPx;
        const py = cy + rPy;
        const dist = Math.hypot(px, py) || 1;
        const ux = px / dist;
        const uy = py / dist;
        const vPx = vx - om * rPy;
        const vPy = vy + om * rPx;
        const lateral = -vPx * uy + vPy * ux;
        const slack = Math.max(0, geo.L0 - dist);
        const side = px > 6 ? -1 : px < -6 ? 1 : bow >= 0 ? 1 : -1;
        const bowTarget =
          -lateral * 0.016 + side * Math.min(42, slack * 0.5);
        bow += (bowTarget - bow) * (1 - Math.exp(-dt * 8));

        renderFrame();
      };

      const onPointerDown = (event) => {
        if (drag) return;
        if (event.isPrimary === false) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        const targetEl = event.target;
        if (
          targetEl instanceof Element &&
          targetEl.closest('button, a, [data-no-drag]')
        ) {
          return;
        }
        event.preventDefault();
        const rect = stage.getBoundingClientRect();
        const qx = event.clientX - rect.left;
        const qy = event.clientY - rect.top;
        const [px, py] = getPivot();
        const dx = qx - px;
        const dy = qy - py;
        const cos = Math.cos(th);
        const sin = Math.sin(th);
        const localX = dx * cos + dy * sin;
        const localY = -dx * sin + dy * cos;
        drag = {
          pointerId: event.pointerId,
          grabX: localX,
          grabY: localY - geo.d,
          targetX: qx,
          targetY: qy,
        };
        windTarget = 0;
        try {
          pivot.setPointerCapture(event.pointerId);
        } catch {
          /* pointer capture is best-effort (synthetic events may reject it) */
        }
        pivot.classList.add('is-dragging');
      };

      const endDrag = () => {
        if (!drag) return;
        const pointerId = drag.pointerId;
        drag = null;
        try {
          if (pivot.hasPointerCapture(pointerId)) {
            pivot.releasePointerCapture(pointerId);
          }
        } catch {
          /* ignore release errors */
        }
        pivot.classList.remove('is-dragging');
      };

      const onPointerMove = (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        if (event.pointerType === 'mouse' && (event.buttons & 1) === 0) {
          endDrag();
          return;
        }
        const rect = stage.getBoundingClientRect();
        drag.targetX = event.clientX - rect.left;
        drag.targetY = event.clientY - rect.top;
      };

      const onPointerUp = (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        endDrag();
      };

      const onHoverMove = (event) => {
        if (drag || event.pointerType !== 'mouse') return;
        const rect = stage.getBoundingClientRect();
        const reach = Math.max(220, geo.w * 0.9);
        const norm = Math.max(
          -1,
          Math.min(1, (event.clientX - rect.left) / reach),
        );
        windTarget = norm * PARAMS.windScale * PARAMS.gravity;
      };

      const onHoverLeave = () => {
        if (drag) return;
        windTarget = 0;
      };

      const onResize = () => {
        const old = initialized
          ? { pivot: getPivot(), th, L0: geo.L0, d: geo.d }
          : null;
        readGeometry();
        if (!initialized) return;
        if (reducedMotion) {
          setRestState();
        } else if (old && old.L0 > 0) {
          if (drag) endDrag();
          const ratio = geo.L0 / old.L0;
          const npx = old.pivot[0] * ratio;
          const npy = old.pivot[1] * ratio;
          th = old.th;
          cx = npx - geo.d * Math.sin(th);
          cy = npy + geo.d * Math.cos(th);
          vx *= 0.4;
          vy *= 0.4;
          om *= 0.4;
          clampToBounds();
        }
        renderFrame();
      };

      readGeometry();
      if (reducedMotion) {
        setRestState();
      } else {
        setDropState();
      }
      initialized = true;
      gsap.set(pivot, { autoAlpha: 1 });
      renderFrame();

      window.addEventListener('resize', onResize);
      let ro;
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(onResize);
        ro.observe(pivot);
        ro.observe(probe);
      }

      if (reducedMotion) {
        return () => {
          window.removeEventListener('resize', onResize);
          if (ro) ro.disconnect();
        };
      }

      pivot.addEventListener('pointerdown', onPointerDown);
      section.addEventListener('pointermove', onHoverMove, { passive: true });
      section.addEventListener('pointerleave', onHoverLeave);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      window.addEventListener('pointercancel', onPointerUp, { passive: true });
      window.addEventListener('blur', endDrag);
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        endDrag();
        pivot.removeEventListener('pointerdown', onPointerDown);
        section.removeEventListener('pointermove', onHoverMove);
        section.removeEventListener('pointerleave', onHoverLeave);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('blur', endDrag);
        window.removeEventListener('resize', onResize);
        if (ro) ro.disconnect();
      };
    },
    { scope: rootRef },
  );

  const handleNav = (event, id) => {
    event.preventDefault();
    playClick();
    scrollToSection(id);
  };

  return (
    <section
      id="home"
      className="hero"
      ref={rootRef}
      data-cinema="home"
      aria-labelledby="hero-title"
    >
      <div className="royal-character royal-character--king" aria-hidden="true">
        <RoyalCharacter character="king" />
      </div>
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">
            <Suit name="spade" className="eyebrow__suit" />
            <span>{home.eyebrow}</span>
            <span className="eyebrow__line" aria-hidden="true" />
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">{home.titleLead}</span>{' '}
            <span className="hero__title-line hero__title-line--accent">
              <em>{home.titleAccent}</em>
            </span>
          </h1>

          <p className="hero__role" data-hero-stagger>
            <Suit name="heart" className="hero__role-suit" />
            {home.role}
          </p>

          <p className="hero__intro" data-hero-stagger>
            {home.intro}
          </p>

          <div className="hero__actions" data-hero-stagger>
            {home.ctas.map((cta) => (
              <a
                key={cta.target}
                href={`#${cta.target}`}
                className={`btn btn--${cta.variant}`}
                onClick={(event) => handleNav(event, cta.target)}
              >
                {cta.label}
                <Icon name={cta.icon} size={18} />
              </a>
            ))}
          </div>

          <div className="hero__tags" data-hero-stagger>
            <span className="chip">
              <Icon name="camera" size={14} />
              Videography
            </span>
            <span className="chip">
              <Icon name="shield" size={14} />
              Cyber Security
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="id-stage" ref={stageRef}>
            <span className="id-probe" ref={probeRef} aria-hidden="true" />

            <svg
              className="lanyard-canvas"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient
                  id={ribbonGradientId}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#07080b" />
                  <stop offset="0.28" stopColor="#1a1d27" />
                  <stop offset="0.52" stopColor="#303543" />
                  <stop offset="0.74" stopColor="#1a1d26" />
                  <stop offset="1" stopColor="#06070a" />
                </linearGradient>
              </defs>
              <path
                id={centerPathId}
                ref={centerPathRef}
                fill="none"
                stroke="none"
                d=""
              />
              <path
                className="lanyard-ribbon"
                ref={ribbonRef}
                fill={`url(#${ribbonGradientId})`}
                d=""
              />
              <path className="lanyard-ribbon__gloss" ref={glossRef} d="" />
              <path className="lanyard-ribbon__stitch" ref={stitchARef} d="" />
              <path className="lanyard-ribbon__stitch" ref={stitchBRef} d="" />
              <text className="lanyard-ribbon__print">
                <textPath
                  href={`#${centerPathId}`}
                  startOffset="0"
                  dominantBaseline="central"
                >
                  {printText}
                </textPath>
              </text>
            </svg>

            <div className="id-clip" ref={clipRef} aria-hidden="true">
              <LanyardClip />
            </div>

            <div
              className="id-pivot"
              ref={pivotRef}
              data-cursor="hover"
            >
              <div className="id-card-flip" ref={flipRef}>
                <IdCardFront
                  data={home.idCard}
                  profile={home.profile}
                  flipped={flipped}
                  onFlip={handleFlip}
                  slotRef={slotRef}
                />
                <IdCardBack
                  backImage={home.cardBack}
                  flipped={flipped}
                  onFlip={handleFlip}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {flipped
          ? 'Showing the Ace of Spades King Portrait back of the ID card.'
          : 'Showing the front of the ID card.'}
      </p>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-track">
          <span className="hero__scroll-line" />
        </span>
      </div>
    </section>
  );
}
