import { useCallback, useRef } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { Icon } from '../components/Icons';
import { CardBackArt } from '../components/Ornaments';
import { Suit } from '../components/Suit';
import { about } from '../data/about';

/** Fan geometry (in multiples of card width) for the front / back cards. */
const getSlots = (cardWidth) => ({
  front: {
    x: cardWidth * 0.41,
    y: 8,
    rotation: 4.5,
    scale: 1,
  },
  back: {
    x: cardWidth * -0.41,
    y: 2,
    rotation: -6.5,
    scale: 0.95,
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

  /* Place both cards in their fanned slots. Front card sits above the back. */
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
        zIndex: isFront ? 3 : 2,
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

  // Shuffle every 5 seconds: the back card arcs forward and becomes the front
  // card while the old front card slides underneath to the back slot.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let timer = null;

        const shuffle = () => {
          const cards = cardRefs.current.filter(Boolean);
          if (cards.length < 2 || busyRef.current) return;

          const fromIndex = frontRef.current;
          const toIndex = (fromIndex + 1) % cards.length;
          targetRef.current = toIndex;

          const slots = getSlots(cards[0].offsetWidth || 260);
          const outgoing = cards[fromIndex];
          const incoming = cards[toIndex];

          busyRef.current = true;
          // Incoming card travels on top the whole time; the outgoing card
          // only drops below it once the swap has finished → no z-fighting.
          gsap.set(incoming, { zIndex: 4 });
          gsap.set(outgoing, { zIndex: 3 });

          const tl = gsap.timeline({
            onComplete: () => {
              frontRef.current = toIndex;
              busyRef.current = false;
              timelineRef.current = null;
              gsap.set(outgoing, { zIndex: 2 });
              gsap.set(incoming, { zIndex: 3 });
            },
          });
          timelineRef.current = tl;

          tl.to(
            incoming,
            {
              x: slots.front.x,
              rotation: slots.front.rotation,
              scale: slots.front.scale,
              duration: 1.05,
              ease: 'power3.inOut',
            },
            0,
          )
            .to(
              incoming,
              {
                keyframes: [
                  { y: slots.back.y - 46, duration: 0.52, ease: 'power2.out' },
                  { y: slots.front.y, duration: 0.53, ease: 'power2.inOut' },
                ],
              },
              0,
            )
            .to(
              outgoing,
              {
                x: slots.back.x,
                rotation: slots.back.rotation,
                scale: slots.back.scale,
                duration: 1.02,
                ease: 'power3.inOut',
              },
              0.12,
            )
            .to(
              outgoing,
              {
                keyframes: [
                  { y: slots.back.y - 8, duration: 0.48, ease: 'power1.inOut' },
                  { y: slots.back.y, duration: 0.54, ease: 'power2.inOut' },
                ],
              },
              0.12,
            );
        };

        const tick = () => {
          if (!document.hidden) shuffle();
          timer = gsap.delayedCall(5, tick);
        };

        timer = gsap.delayedCall(5, tick);

        return () => {
          if (timer) timer.kill();
          if (timelineRef.current) {
            timelineRef.current.kill();
            timelineRef.current = null;
          }
          busyRef.current = false;
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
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
          {/* Two fanned cards that physically swap every 5 seconds */}
          <div className="about__fan" data-reveal>
            <div className="about-fan__glow" aria-hidden="true" />
            <div className="about-fan__stage" ref={stageRef} aria-hidden="false">
              <div className="about-fan__ghost" aria-hidden="true">
                <CardBackArt />
              </div>
              {about.cards.map((card, index) => (
                <article
                  key={card.id}
                  className={`fan-card fan-card--${card.id}`}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  aria-label={`${card.title} — ${card.subtitle}`}
                >
                  <div className="fan-card__face">
                    <img
                      src={card.image}
                      alt={card.alt}
                      width="720"
                      height="960"
                      loading="lazy"
                      decoding="async"
                      draggable="false"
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
                </article>
              ))}
            </div>
            <p className="about-fan__note">
              <Icon name="rotate" size={13} />
              <span>A fresh shuffle every few seconds</span>
            </p>
          </div>

          {/* Written descriptions: Videography, then Cyber Security */}
          <div className="about__copy">
            {about.blocks.map((block, index) => (
              <article
                key={block.id}
                className={`about-block about-block--${block.id}`}
                data-reveal
                data-reveal-delay={(0.08 + index * 0.1).toFixed(2)}
              >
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
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
