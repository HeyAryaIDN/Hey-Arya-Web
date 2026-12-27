import { useCallback, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../animations/gsap';
import { Icon } from '../components/Icons';
import { CardBackArt } from '../components/Ornaments';
import { RoyalCharacter } from '../components/RoyalCharacters';
import { Suit } from '../components/Suit';
import { about } from '../data/about';

/** Fan geometry (in multiples of card width) for the foreground / background
    slots. Cards overlap slightly and sit at distinct fan angles. */
const getSlots = (cardWidth) => ({
  front: {
    x: cardWidth * 0.36,
    y: 6,
    rotation: 6,
    scale: 1,
    z: 46,
  },
  back: {
    x: cardWidth * -0.36,
    y: -4,
    rotation: -8,
    scale: 0.96,
    z: 0,
  },
  // Perfectly aligned centre position for the combined stack flip.
  stack: {
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
  },
});

export function About() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const frontRef = useRef(0);
  const targetRef = useRef(0);
  const busyRef = useRef(false);
  const timelineRef = useRef(null);
  const timerRef = useRef(null);
  const pendingLayoutRef = useRef(false);

  /* Place both cards in their fanned slots. Depth is driven by translateZ so
     foreground/background order is continuous — never an instant z-index flip. */
  const resetLayout = useCallback(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    busyRef.current = false;
    frontRef.current = targetRef.current;

    const slots = getSlots(cards[0].offsetWidth || 260);
    cards.forEach((card, index) => {
      const isFront = index === frontRef.current;
      gsap.set(card, {
        ...(isFront ? slots.front : slots.back),
        xPercent: -50,
        yPercent: -50,
        transformOrigin: '50% 50%',
      });
      gsap.set(card.querySelector('.fan-card__flipper'), {
        rotationY: 0,
        transformOrigin: '50% 50%',
      });
      gsap.set(card.querySelector('.fan-card__aura'), {
        opacity: isFront ? 1 : 0.15,
        scale: 1,
      });
    });
  }, []);

  // Static fan layout + responsive repositioning (works with reduced motion too).
  useGSAP(
    () => {
      resetLayout();
      const stage = stageRef.current;
      if (!stage) return undefined;

      let frame = 0;
      const schedule = () => {
        if (frame) return;
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          // Never interrupt an active shuffle on resize; re-measure when it ends.
          if (busyRef.current) {
            pendingLayoutRef.current = true;
            return;
          }
          resetLayout();
        });
      };

      const observer = new ResizeObserver(schedule);
      observer.observe(stage);
      window.addEventListener('resize', schedule);

      return () => {
        if (frame) window.cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener('resize', schedule);
      };
    },
    { scope: rootRef },
  );

  /* Coordinated FAN → ALIGNED STACK → FLIP BACK → FLIP FRONT (exchange) →
     REVERSE FAN sequence. Both cards flip together as one stack; the layer
     exchange happens at 180° while they are aligned with identical backs
     facing the viewer, so the swap is completely invisible. */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const PAUSE = 5;

        const scheduleNext = (delay) => {
          if (timerRef.current) timerRef.current.kill();
          timerRef.current = gsap.delayedCall(delay, () => {
            if (document.hidden) {
              scheduleNext(0.8);
              return;
            }
            shuffle();
          });
        };

        const shuffle = () => {
          const cards = cardRefs.current.filter(Boolean);
          if (cards.length < 2 || busyRef.current || timelineRef.current) return;

          const fromIndex = frontRef.current;
          const toIndex = (fromIndex + 1) % cards.length;
          targetRef.current = toIndex;

          const slots = getSlots(cards[0].offsetWidth || 260);
          const fanPose = (slot) => ({
            x: slot.x,
            y: slot.y,
            rotation: slot.rotation,
            scale: slot.scale,
          });
          const outgoing = cards[fromIndex];
          const incoming = cards[toIndex];
          const outFlipper = outgoing.querySelector('.fan-card__flipper');
          const inFlipper = incoming.querySelector('.fan-card__flipper');
          const outgoingAura = outgoing.querySelector('.fan-card__aura');
          const incomingAura = incoming.querySelector('.fan-card__aura');

          busyRef.current = true;
          const tl = gsap.timeline({
            onComplete: () => {
              gsap.set([outFlipper, inFlipper], { rotationY: 0 });
              frontRef.current = toIndex;
              timelineRef.current = null;
              busyRef.current = false;
              if (pendingLayoutRef.current) {
                pendingLayoutRef.current = false;
                resetLayout();
              }
              scheduleNext(PAUSE);
            },
          });
          timelineRef.current = tl;

          /* Phase 2 (0 → 0.68): gather the fan into one aligned stack —
             depth order is untouched until both cards are perfectly aligned. */
          tl.to(
            [outgoing, incoming],
            {
              ...fanPose(slots.stack),
              duration: 0.68,
              ease: 'power2.inOut',
            },
            0,
          )
            .to(
              [outgoingAura, incomingAura],
              { opacity: 0.6, duration: 0.68, ease: 'power2.inOut' },
              0,
            )

            /* Phase 3 (0.68 → 1.38): flip the aligned stack backward together. */
            .to(
              [outFlipper, inFlipper],
              { rotationY: 180, duration: 0.7, ease: 'power2.inOut' },
              0.68,
            )

            /* Phase 4 (1.38): exchange stacking order while aligned and both
               backs (identical) face the viewer — no visible layer pop. */
            .set(outgoing, { z: slots.back.z }, 1.38)
            .set(incoming, { z: slots.front.z }, 1.38)

            /* Phase 4 (1.38 → 2.08): flip the stack forward together; the new
               foreground card is already on top as the front faces return. */
            .to(
              [outFlipper, inFlipper],
              { rotationY: 360, duration: 0.7, ease: 'power2.inOut' },
              1.38,
            )

            /* Phase 5 (2.08 → 2.9): open from the aligned stack into the
               reversed fan with swapped foreground / background shadows. */
            .to(
              incoming,
              {
                ...fanPose(slots.front),
                y: slots.front.y + 2,
                duration: 0.82,
                ease: 'power2.out',
              },
              2.08,
            )
            .to(
              outgoing,
              {
                ...fanPose(slots.back),
                y: slots.back.y + 2,
                duration: 0.82,
                ease: 'power2.out',
              },
              2.08,
            )
            .to(
              incomingAura,
              { opacity: 1, duration: 0.82, ease: 'power2.out' },
              2.08,
            )
            .to(
              outgoingAura,
              { opacity: 0.15, duration: 0.82, ease: 'power2.out' },
              2.08,
            )
            /* Final gentle settle into exact fan slots. */
            .to(
              incoming,
              { ...fanPose(slots.front), duration: 0.2, ease: 'sine.out' },
              2.9,
            )
            .to(
              outgoing,
              { ...fanPose(slots.back), duration: 0.2, ease: 'sine.out' },
              2.9,
            );
        };

        const triggerShuffle = () => {
          if (timerRef.current) timerRef.current.kill();
          timerRef.current = gsap.delayedCall(0.35, () => {
            if (!document.hidden) shuffle();
            scheduleNext(PAUSE);
          });
        };

        scheduleNext(2.4);

        // Re-shuffle shortly after the visitor returns to the section.
        const reentry = ScrollTrigger.create({
          trigger: rootRef.current,
          start: 'top 78%',
          end: 'bottom top',
          onEnter: triggerShuffle,
          onEnterBack: triggerShuffle,
        });

        return () => {
          reentry.kill();
          if (timerRef.current) {
            timerRef.current.kill();
            timerRef.current = null;
          }
          if (timelineRef.current) {
            timelineRef.current.kill();
            timelineRef.current = null;
          }
          busyRef.current = false;
          pendingLayoutRef.current = false;
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );
  // Playing-card hover tilt for the description cards (separate inner element
  // so it never conflicts with the [data-reveal] entrance on the outer box).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cleanups = [];
        const blocks = gsap.utils.toArray('.about-block', rootRef.current);

        blocks.forEach((block) => {
          const tilt = block.querySelector('.about-block__tilt');
          if (!tilt) return;

          const setRotX = gsap.quickTo(tilt, 'rotationX', {
            duration: 0.55,
            ease: 'power3.out',
          });
          const setRotY = gsap.quickTo(tilt, 'rotationY', {
            duration: 0.55,
            ease: 'power3.out',
          });
          const setY = gsap.quickTo(tilt, 'y', {
            duration: 0.55,
            ease: 'power3.out',
          });
          const setScale = gsap.quickTo(tilt, 'scale', {
            duration: 0.45,
            ease: 'power3.out',
          });

          const onMove = (event) => {
            if (event.pointerType === 'touch') return;
            const rect = tilt.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            setRotY(nx * 5);
            setRotX(-ny * 4.5);
            setY(-4);
            setScale(1.012);
          };

          const onLeave = () => {
            setRotX(0);
            setRotY(0);
            setY(0);
            setScale(1);
          };

          const onDown = (event) => {
            if (event.pointerType === 'touch') setScale(0.988);
          };
          const onUp = () => setScale(1);

          block.addEventListener('pointermove', onMove);
          block.addEventListener('pointerleave', onLeave);
          block.addEventListener('pointerdown', onDown);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);

          cleanups.push(() => {
            block.removeEventListener('pointermove', onMove);
            block.removeEventListener('pointerleave', onLeave);
            block.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
          });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      id="about"
      className="section about"
      data-cinema="about"
      aria-labelledby="about-title"
    >
      <div className="royal-character royal-character--queen" aria-hidden="true">
        <RoyalCharacter character="queen" />
      </div>
      <div className="container" ref={rootRef}>
        <div className="section-head section-head--wide" data-reveal>
          <p className="eyebrow">
            <Suit name="heart" className="eyebrow__suit" />
            <span>{about.eyebrow}</span>
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 className="section-title" id="about-title">
            {about.titleLead} <em>{about.titleAccent}</em>
          </h2>
          <p className="section-lead">{about.subtitle}</p>
        </div>

        <div className="about__grid">
          {/* Two large fanned cards with front and back faces that flip alternately */}
          <div className="about__fan" data-reveal>
            <div className="about-fan__glow" aria-hidden="true" />
            <div className="about-fan__stage" ref={stageRef} aria-hidden="false">
              {about.cards.map((card, index) => (
                <article
                  key={card.id}
                  className={`fan-card fan-card--${card.id}`}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  aria-label={`${card.title} — ${card.subtitle}`}
                >
                  <span className="fan-card__aura" aria-hidden="true" />
                  <div className="fan-card__flipper">
                    <div className="fan-card__face fan-card__face--front">
                      <img
                        src={card.image}
                        alt={card.alt}
                        width="720"
                        height="960"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                      <span className="fan-card__shade" aria-hidden="true" />
                      <span className="fan-card__index" aria-hidden="true">
                        <b>{card.rank}</b>
                        <Suit name={card.suit} />
                      </span>
                      <span className="fan-card__brand" aria-hidden="true">
                        HEY ARYA
                      </span>
                      <span className="fan-card__seal" aria-hidden="true">
                        <Suit name={card.suit} />
                      </span>
                      <div className="fan-card__caption">
                        <h3 className="fan-card__title">{card.title}</h3>
                        <p className="fan-card__subtitle">{card.subtitle}</p>
                      </div>
                    </div>
                    <div
                      className="fan-card__face fan-card__face--back"
                      aria-hidden="true"
                    >
                      <CardBackArt />
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="about-fan__note">
              <Icon name="rotate" size={13} />
              <span>A fresh shuffle every few seconds</span>
            </p>
          </div>

          {/* Playing-card description boxes: Videography, then Cyber Security */}
          {about.blocks.map((block, index) => (
            <article
              key={block.id}
              className={`about-block about-block--${block.id}`}
              data-reveal
              data-reveal-delay={(0.08 + index * 0.1).toFixed(2)}
            >
              <div className="about-block__tilt">
                <span className="about-block__glare" aria-hidden="true" />
                <span className="about-block__frame" aria-hidden="true" />
                <span className="about-block__corner about-block__corner--tl" aria-hidden="true">
                  <b>{block.rank}</b>
                  <Suit name={block.suit} />
                </span>
                <span className="about-block__corner about-block__corner--br" aria-hidden="true">
                  <b>{block.rank}</b>
                  <Suit name={block.suit} />
                </span>
                <div className="about-block__head">
                  <span className="about-block__icon" aria-hidden="true">
                    <Icon name={block.icon} size={22} />
                  </span>
                  <span className="about-block__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="about-block__title">{block.title}</h3>
                <p className="about-block__text">{block.text}</p>
                <p className="about-block__tagline">
                  <span className="about-block__tagline-line" aria-hidden="true" />
                  {block.tagline}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
