import { useId, useRef, useState } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { Icon } from '../components/Icons';
import { Suit } from '../components/Suit';
import { home } from '../data/home';
import { useSound } from '../sound/SoundProvider';
import { scrollToSection } from '../utils/scroll';

/* ------------------------------------------------------------------ */
/* Lanyard: printed strap + metal clip                                 */
/* ------------------------------------------------------------------ */

function LanyardClip() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const metal = `clip-metal-${uid}`;
  return (
    <svg
      className="lanyard__clip"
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

function Lanyard({ text, pathRef, rootRef }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const strapPath = `lanyard-path-${uid}`;
  return (
    <div className="lanyard" ref={rootRef} aria-hidden="true">
      <div className="lanyard__strap">
        <svg
          className="lanyard__strap-svg"
          viewBox="0 0 240 300"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id={`${strapPath}-metal`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#07080b" />
              <stop offset="0.2" stopColor="#171a22" />
              <stop offset="0.43" stopColor="#2a2e3a" />
              <stop offset="0.56" stopColor="#1b1e27" />
              <stop offset="0.8" stopColor="#12141b" />
              <stop offset="1" stopColor="#06070a" />
            </linearGradient>
            <path
              id={strapPath}
              ref={pathRef}
              d="M120 0 C120 100 120 200 120 300"
            />
          </defs>
          <use
            href={`#${strapPath}`}
            className="lanyard__strap-ribbon"
            stroke={`url(#${strapPath}-metal)`}
          />
          <use
            href={`#${strapPath}`}
            className="lanyard__strap-stitch"
            transform="translate(-14 0)"
          />
          <use
            href={`#${strapPath}`}
            className="lanyard__strap-stitch"
            transform="translate(14 0)"
          />
          <text className="lanyard__strap-print">
            <textPath href={`#${strapPath}`} startOffset="4">
              {`${text}  ♠  ${text}  ♥  ${text}  ♠  ${text}`}
            </textPath>
          </text>
        </svg>
      </div>
      <LanyardClip />
    </div>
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
/* The playing-card ID badge                                           */
/* ------------------------------------------------------------------ */

function CardFlipButton({ flipped, onClick, side }) {
  return (
    <button
      className="id-card__flip"
      type="button"
      aria-label={`Show ${flipped ? 'front' : 'back'} of ID card`}
      aria-pressed={flipped}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
    >
      <Icon name="rotate" size={16} />
      <span className="sr-only">{`Flip card from ${side}`}</span>
    </button>
  );
}

function IdCard({ data, profile, enterRef, tiltRef, flipped, onFlip }) {
  return (
    <div className="id-tilt" ref={tiltRef} data-id-tilt>
      <div className="id-enter" ref={enterRef}>
        <div className="id-card-wrap" data-cursor="hover" tabIndex="0" role="group" aria-label="Draggable ID card. Use arrow keys to move it.">
          <div className={`id-card${flipped ? ' is-flipped' : ''}`}>
            <div className="id-card__inner">
              <article className="id-card__face id-card__face--front" aria-hidden={flipped} inert={flipped}>
                <div className="id-card__sheen" aria-hidden="true" />

                <div className="id-card__slot" aria-hidden="true">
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
                    <img
                      src={profile.src}
                      srcSet={profile.srcSet}
                      sizes={profile.sizes}
                      alt={profile.alt}
                      width="600"
                      height="800"
                      decoding="async"
                      fetchPriority="high"
                    />
                    <span className="id-card__photo-shade" aria-hidden="true" />
                  </div>
                  <CardChip />
                  <figcaption className="id-card__photo-caption">
                    <Suit name={data.cornerSuit} />
                    <span>Visual Storyteller</span>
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
                <CardFlipButton flipped={flipped} onClick={onFlip} side="front" />
              </article>

              <article className="id-card__face id-card__face--back" aria-hidden={!flipped} inert={!flipped}>
                <div className="id-card__slot" aria-hidden="true">
                  <span />
                </div>
                <span className="id-card__index id-card__index--tl" aria-hidden="true">
                  A <Suit name="spade" />
                </span>
                <span className="id-card__index id-card__index--br" aria-hidden="true">
                  A <Suit name="spade" />
                </span>
                <div className="king-card__heading">HEY ARYA · EST. MMXXIV</div>
                <div className="king-card__frame">
                  <img
                    className="king-card__portrait"
                    src="/media/profile/ace-of-spades-king-portrait.png"
                    alt="Ace of Spades playing-card portrait of a king"
                    width="1024"
                    height="1536"
                    decoding="async"
                  />
                </div>
                <div className="king-card__title">ACE OF SPADES</div>
                <div className="king-card__subtitle">THE CREATIVE · THE CURIOUS</div>
                <CardFlipButton flipped={flipped} onClick={onFlip} side="back" />
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home / hero section                                                 */
/* ------------------------------------------------------------------ */

export function Home() {
  const { playClick } = useSound();
  const rootRef = useRef(null);
  const swingRef = useRef(null);
  const tiltRef = useRef(null);
  const enterRef = useRef(null);
  const lanyardRef = useRef(null);
  const strapPathRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    pointerX: 0,
    pointerY: 0,
  });
  const physicsRef = useRef({
    x: 0,
    y: 0,
    rotation: 0,
    vx: 0,
    vy: 0,
    vRotation: 0,
    targetX: 0,
    targetY: 0,
    targetRotation: 0,
  });
  const [flipped, setFlipped] = useState(false);

  /* Cinematic entrance (once per mount) */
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
      gsap.set(q('.lanyard'), { scaleY: 0, transformOrigin: '50% 0%' });
      gsap.set(q('.id-enter'), { autoAlpha: 0, y: -54, rotation: -7 });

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
        .to(
          q('.lanyard'),
          { scaleY: 1, duration: 0.6, ease: 'power2.out' },
          0.3,
        )
        .to(
          q('.id-enter'),
          {
            autoAlpha: 1,
            y: 0,
            rotation: 0,
            duration: 1.15,
            ease: 'back.out(1.35)',
          },
          0.72,
        )
        // One soft settling sway after the card lands
        .to(
          q('.id-swing'),
          {
            keyframes: [
              { rotation: 2.4, duration: 0.55, ease: 'sine.out' },
              { rotation: -1.5, duration: 0.7, ease: 'sine.inOut' },
              { rotation: 0.6, duration: 0.6, ease: 'sine.inOut' },
              { rotation: 0, duration: 0.6, ease: 'sine.inOut' },
            ],
          },
          1.28,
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

  /* Spring physics keep the badge attached while it is dragged or released. */
  useGSAP(
    () => {
      const tilt = tiltRef.current;
      const lanyard = lanyardRef.current;
      const path = strapPathRef.current;
      if (!tilt || !lanyard || !path) return undefined;

      const state = physicsRef.current;
      const setX = gsap.quickSetter(tilt, 'x', 'px');
      const setRotation = gsap.quickSetter(tilt, 'rotation', 'deg');
      const tick = () => {
        const dt = Math.min(gsap.ticker.deltaRatio(60) / 60, 0.04);
        const drag = dragRef.current;

        state.vx += ((state.targetX - state.x) * 66 - state.vx * 13) * dt;
        state.vy += ((state.targetY - state.y) * 58 - state.vy * 12) * dt;
        state.vRotation +=
          ((state.targetRotation - state.rotation) * 62 - state.vRotation * 13) * dt;
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        state.rotation += state.vRotation * dt;

        if (!drag.active && Math.abs(state.x) < 0.08 && Math.abs(state.y) < 0.08) {
          state.x = 0;
          state.y = 0;
        }
        setX(state.x);
        setRotation(state.rotation);

        path.setAttribute(
          'd',
          `M120 0 C${120 + state.x * 0.12} 92 ${120 + state.x * 0.72} 214 ${120 + state.x} 300`,
        );
        lanyard.style.setProperty('--lanyard-stretch', `${state.y}px`);
        lanyard.style.setProperty('--lanyard-pull-x', `${state.x}px`);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: rootRef },
  );

  const getDragLimits = () => {
    const card = tiltRef.current;
    if (!card) return { x: 0, y: 0 };
    const rect = card.getBoundingClientRect();
    const currentX = physicsRef.current.x;
    const maxX = Math.max(
      0,
      Math.min(
        190,
        rect.left - currentX - 12,
        window.innerWidth - (rect.right - currentX) - 12,
      ),
    );
    const strapLength =
      lanyardRef.current.querySelector('.lanyard__strap').getBoundingClientRect().height -
      physicsRef.current.y;
    return { x: maxX, minY: Math.max(-72, 48 - strapLength), y: 210 };
  };

  const handlePointerDown = (event) => {
    if (event.target.closest('button')) return;
    const state = physicsRef.current;
    const drag = dragRef.current;
    drag.active = true;
    drag.pointerId = event.pointerId;
    drag.pointerX = event.clientX;
    drag.pointerY = event.clientY;
    drag.startX = state.x;
    drag.startY = state.y;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const state = physicsRef.current;
    const limits = getDragLimits();
    state.targetX = gsap.utils.clamp(
      -limits.x,
      limits.x,
      drag.startX + event.clientX - drag.pointerX,
    );
    state.targetY = gsap.utils.clamp(
      limits.minY,
      limits.y,
      drag.startY + event.clientY - drag.pointerY,
    );
    state.targetRotation = gsap.utils.clamp(-22, 22, state.targetX * 0.035);
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    drag.active = false;
    drag.pointerId = null;
    const state = physicsRef.current;
    state.targetX = 0;
    state.targetY = 0;
    state.targetRotation = 0;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleCardKeyDown = (event) => {
    if (event.target.closest('button')) return;
    const movement = 20;
    const limits = getDragLimits();
    const state = physicsRef.current;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      state.targetX = gsap.utils.clamp(
        -limits.x,
        limits.x,
        state.targetX + (event.key === 'ArrowLeft' ? -movement : movement),
      );
      state.targetRotation = gsap.utils.clamp(-22, 22, state.targetX * 0.035);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      state.targetY = gsap.utils.clamp(
        limits.minY,
        limits.y,
        state.targetY + (event.key === 'ArrowUp' ? -movement : movement),
      );
    }
  };

  const handleNav = (event, id) => {
    event.preventDefault();
    playClick();
    scrollToSection(id);
  };

  return (
    <section id="home" className="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">
            <Suit name="spade" className="eyebrow__suit" />
            <span>{home.eyebrow}</span>
            <span className="eyebrow__line" aria-hidden="true" />
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">
              {home.titleLead} <em>{home.titleAccent}</em>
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
          <div className="id-anchor">
            <div className="id-swing" ref={swingRef}>
              <Lanyard
                text={home.lanyard.text}
                rootRef={lanyardRef}
                pathRef={strapPathRef}
              />
              <div
                className="id-drag-surface"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleCardKeyDown}
              >
                <IdCard
                  data={home.idCard}
                  profile={home.profile}
                  enterRef={enterRef}
                  tiltRef={tiltRef}
                  flipped={flipped}
                  onFlip={() => setFlipped((value) => !value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-track">
          <span className="hero__scroll-line" />
        </span>
      </div>
    </section>
  );
}
