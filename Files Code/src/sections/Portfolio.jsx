import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { Icon } from '../components/Icons';
import { CardBackArt } from '../components/Ornaments';
import { RoyalCharacter } from '../components/RoyalCharacters';
import { Suit } from '../components/Suit';
import { portfolio } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useSound } from '../sound/SoundProvider';

/* ------------------------------------------------------------------ */
/* Work card                                                           */
/* ------------------------------------------------------------------ */

function WorkCard({ item, kind, onAction, onZoom }) {
  const [previewing, setPreviewing] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const videoRef = useRef(null);
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;
  const hasVideo = Boolean(item.video);
  const hasLink = Boolean(item.url);
  const hasPoster = Boolean(item.poster);
  const isContainedImage = item.imageFit === 'contain';
  const isZoomable = isContainedImage && hasPoster && Boolean(onZoom);

  /* Play using the visitor's sound preference. Browsers can block unmuted
     playback on hover (not a user gesture), so fall back to muted playback
     and let the sound control enable audio on a direct click/tap. */
  const playPreview = useCallback(async (video, wantSound) => {
    video.muted = !wantSound;
    try {
      await video.play();
      return !video.muted;
    } catch {
      if (!wantSound) return null;
      video.muted = true;
      try {
        await video.play();
        return false;
      } catch {
        return null;
      }
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    let cancelled = false;

    if (previewing) {
      playPreview(video, soundOnRef.current)
        .then((playingWithSound) => {
          if (cancelled) return;
          if (playingWithSound === null) {
            setPreviewing(false);
          } else if (!playingWithSound) {
            setSoundOn(false);
          }
        })
        .catch(() => {});
    } else {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* metadata not ready yet */
      }
    }

    return () => {
      cancelled = true;
    };
  }, [previewing, playPreview]);

  const handlePointerEnter = (event) => {
    if (!hasVideo || event.pointerType !== 'mouse') return;
    setPreviewing(true);
  };

  const handlePointerLeave = (event) => {
    if (!hasVideo || event.pointerType !== 'mouse') return;
    setPreviewing(false);
  };

  const togglePreview = () => {
    if (!hasVideo) return;
    onAction();
    setPreviewing((value) => !value);
  };

  const toggleSound = () => {
    if (!hasVideo) return;
    onAction();
    const next = !soundOn;
    setSoundOn(next);
    const video = videoRef.current;
    if (!video) return;
    video.muted = !next;
    if (next && previewing && video.paused) {
      playPreview(video, true)
        .then((playingWithSound) => {
          if (playingWithSound === false) setSoundOn(false);
        })
        .catch(() => {});
    }
  };

  const typeLabel = item.type || (kind === 'certificates' ? 'Certificate' : 'Project');

  const mediaVisual = hasPoster ? (
    <img
      className="work-card__poster"
      src={item.poster}
      alt={item.alt || `${item.title} preview`}
      loading="lazy"
      decoding="async"
      draggable="false"
    />
  ) : (
    <div className="work-card__placeholder" role="img" aria-label={item.alt}>
      <CardBackArt className="work-card__backart" />
    </div>
  );

  return (
    <article
      className={`work-card${previewing ? ' is-previewing' : ''}${
        isContainedImage ? ' work-card--contain' : ''
      }`}
    >
      <div
        className="work-card__media"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {isZoomable ? (
          <button
            type="button"
            className="work-card__image-btn"
            onClick={() => onZoom(item)}
            aria-label={`View full-size image: ${item.title}`}
          >
            {mediaVisual}
            <span className="work-card__zoom-hint" aria-hidden="true">
              <Icon name="arrowUpRight" size={13} />
              Full size
            </span>
          </button>
        ) : (
          mediaVisual
        )}

        {hasVideo && (
          <video
            ref={videoRef}
            className="work-card__video"
            src={item.video}
            poster={item.poster || undefined}
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        )}

        <span className="work-card__badge">
          <Suit name="diamond" />
          {typeLabel}
        </span>

        {hasVideo && (
          <>
            <button
              type="button"
              className={`work-card__sound-btn${soundOn ? ' is-on' : ''}`}
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={
                soundOn
                  ? `Mute sound for ${item.title}`
                  : `Unmute sound for ${item.title}`
              }
              title={soundOn ? 'Mute video sound' : 'Unmute video sound'}
            >
              <Icon name={soundOn ? 'soundOn' : 'soundOff'} size={15} />
            </button>
            <button
              type="button"
              className={`work-card__preview-btn${previewing ? ' is-on' : ''}`}
              onClick={togglePreview}
              aria-pressed={previewing}
              aria-label={
                previewing
                  ? `Pause preview of ${item.title}`
                  : soundOn
                    ? `Play preview with sound of ${item.title}`
                    : `Play muted preview of ${item.title}`
              }
            >
              <Icon name={previewing ? 'pause' : 'play'} size={15} />
            </button>
          </>
        )}

        <span className="work-card__fade" aria-hidden="true" />
      </div>

      <div className="work-card__body">
        <p className="work-card__meta">
          <span className="work-card__meta-gem" aria-hidden="true" />
          {item.meta}
        </p>
        <h4 className="work-card__title">{item.title}</h4>
        <p className="work-card__desc">{item.description}</p>

        {Array.isArray(item.stack) && item.stack.length > 0 && (
          <ul className="work-card__stack" aria-label="Tools and techniques">
            {item.stack.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="work-card__foot">
        <span className="work-card__status">
          {hasLink ? 'External link' : 'Link pending'}
        </span>
        {hasLink ? (
          <a
            className="work-card__cta"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onAction}
          >
            View Detail
            <Icon name="external" size={15} />
          </a>
        ) : (
          <button
            type="button"
            className="work-card__cta is-disabled"
            disabled
            aria-disabled="true"
            aria-label={`View Detail — link not added yet for ${item.title}`}
            title="No link has been added for this item yet"
          >
            View Detail
            <Icon name="linkOff" size={15} />
          </button>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Horizontal collection (projects or certificates)                    */
/* ------------------------------------------------------------------ */

function Collection({ id, title, eyebrow, items, emptyText, kind, onAction, onZoom }) {
  const trackRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [edges, setEdges] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right },
    );
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    window.addEventListener('resize', updateEdges);
    window.addEventListener('load', updateEdges);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateEdges).catch(() => {});
    }

    return () => {
      el.removeEventListener('scroll', updateEdges);
      observer.disconnect();
      window.removeEventListener('resize', updateEdges);
      window.removeEventListener('load', updateEdges);
    };
  }, [updateEdges, items.length]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.work-card');
    const gap = parseFloat(getComputedStyle(el).columnGap || '20') || 20;
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.82;
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const hasItems = items.length > 0;
  const count = String(items.length).padStart(2, '0');

  return (
    <section
      className={`collection collection--${kind}`}
      aria-labelledby={`${id}-${kind}-title`}
    >
      <header className="collection__head">
        <div className="collection__heading">
          <span className="collection__eyebrow">
            <span className="collection__eyebrow-line" aria-hidden="true" />
            {eyebrow}
          </span>
          <h4 className="collection__title" id={`${id}-${kind}-title`}>
            {title}
            <span className="collection__count" aria-label={`${items.length} items`}>
              {count}
            </span>
          </h4>
        </div>

        <div className="collection__nav">
          <button
            type="button"
            className="collection__arrow"
            onClick={() => scrollByCard(-1)}
            disabled={!edges.left}
            aria-label={`Scroll ${title.toLowerCase()} backward`}
          >
            <Icon name="arrowLeft" size={18} />
          </button>
          <button
            type="button"
            className="collection__arrow"
            onClick={() => scrollByCard(1)}
            disabled={!edges.right}
            aria-label={`Scroll ${title.toLowerCase()} forward`}
          >
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </header>

      {hasItems ? (
        <div
          className={`collection__viewport${edges.left ? ' has-left' : ''}${
            edges.right ? ' has-right' : ''
          }`}
        >
          <ul className="collection__track" ref={trackRef}>
            {items.map((item) => (
              <li className="collection__item" key={item.id}>
                <WorkCard
                  item={item}
                  kind={kind}
                  onAction={onAction}
                  onZoom={onZoom}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="collection__empty" role="note">
          <span className="collection__empty-art" aria-hidden="true">
            <CardBackArt showCenter={false} />
          </span>
          <div className="collection__empty-copy">
            <p className="collection__empty-title">
              {kind === 'certificates'
                ? 'Certificates coming soon'
                : 'Projects coming soon'}
            </p>
            <p className="collection__empty-text">{emptyText}</p>
          </div>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Full-size certificate view                                          */
/* ------------------------------------------------------------------ */

function CertificateLightbox({ item, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="cert-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        className="cert-lightbox__close"
        onClick={onClose}
        aria-label="Close full-size certificate view"
        ref={closeRef}
      >
        <Icon name="close" size={20} />
      </button>
      <figure
        className="cert-lightbox__figure"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={item.poster} alt={item.alt || item.title} />
        <figcaption>
          <Suit name="diamond" />
          <span>{item.title}</span>
        </figcaption>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portfolio section                                                   */
/* ------------------------------------------------------------------ */

export function Portfolio() {
  const { playClick } = useSound();
  const reducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(portfolio.categories[0].id);
  const [lightboxItem, setLightboxItem] = useState(null);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const tabsRef = useRef(null);
  const indicatorRef = useRef(null);
  const tabRefs = useRef([]);

  const categories = portfolio.categories;
  const activeIndex = Math.max(
    0,
    categories.findIndex((category) => category.id === activeId),
  );
  const activeCategory = categories[activeIndex];

  /* Sliding tab indicator (first placement instant, later changes animated) */
  useLayoutEffect(() => {
    const bar = tabsRef.current;
    const indicator = indicatorRef.current;
    if (!bar || !indicator) return undefined;

    let cancelled = false;

    const place = (animate) => {
      if (cancelled) return;
      const active = bar.querySelector('.portfolio-tab.is-active');
      if (!active) return;
      const x = active.offsetLeft;
      const width = active.offsetWidth;
      if (!animate || reducedMotion) {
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
    observer.observe(bar);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => place(false)).catch(() => {});
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [activeId, reducedMotion]);

  /* Fade / lift the panel content when the category changes */
  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel || reducedMotion) return;
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );
    },
    { dependencies: [activeId, reducedMotion], scope: rootRef },
  );

  const selectCategory = (id) => {
    if (id === activeId) return;
    playClick();
    setActiveId(id);
  };

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    selectCategory(categories[nextIndex].id);
    const nextTab = tabRefs.current[nextIndex];
    if (nextTab) nextTab.focus();
  };

  return (
    <section
      id="portfolio"
      className="section portfolio"
      data-cinema="portfolio"
      aria-labelledby="portfolio-title"
      ref={rootRef}
    >
      <div className="royal-character royal-character--jack" aria-hidden="true">
        <RoyalCharacter character="jack" />
      </div>
      <div className="container">
        <div className="section-head section-head--wide" data-reveal>
          <p className="eyebrow">
            <Suit name="diamond" className="eyebrow__suit" />
            <span>{portfolio.eyebrow}</span>
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 className="section-title" id="portfolio-title">
            {portfolio.titleLead} <em>{portfolio.titleAccent}</em>
          </h2>
          <p className="section-lead">{portfolio.intro}</p>
        </div>

        <div className="portfolio__tabs-row" data-reveal>
          <div
            className="portfolio__tabs"
            role="tablist"
            aria-label="Portfolio categories"
            ref={tabsRef}
          >
            <span
              className="portfolio__tab-indicator"
              ref={indicatorRef}
              aria-hidden="true"
            />
            {categories.map((category, index) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  className={`portfolio-tab${isActive ? ' is-active' : ''}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isActive ? 0 : -1}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  onClick={() => selectCategory(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="portfolio-tab__suit" aria-hidden="true">
                    <Suit name={category.id === 'videography' ? 'heart' : 'spade'} />
                  </span>
                  <span className="portfolio-tab__icon" aria-hidden="true">
                    <Icon name={category.icon} size={18} />
                  </span>
                  {category.label}
                </button>
              );
            })}
          </div>
          <p className="portfolio__tabs-note">
            Two crafts, one standard — pick a side to explore.
          </p>
        </div>

        <div
          className="portfolio__panel"
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          key={activeCategory.id}
          ref={panelRef}
        >
          <div className="portfolio-panel__top">
            <div className="portfolio-panel__intro">
              <h3 className="portfolio-panel__title">
                <span className="portfolio-panel__title-suit" aria-hidden="true">
                  <Suit name={activeCategory.id === 'videography' ? 'heart' : 'spade'} />
                </span>
                {activeCategory.title}
              </h3>
              <p className="portfolio-panel__desc">{activeCategory.description}</p>
            </div>

            <div className="portfolio-panel__stack">
              <p className="portfolio-panel__stack-label">
                {activeCategory.stackLabel}
              </p>
              <ul className="portfolio-panel__chips">
                {activeCategory.stack.map((tool) => (
                  <li className="chip" key={tool}>
                    <Icon name="sparkle" size={12} />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Collection
            id={activeCategory.id}
            kind="projects"
            title="Projects"
            eyebrow="Selected work"
            items={activeCategory.projects}
            emptyText="No projects have been published in this category yet."
            onAction={playClick}
            onZoom={setLightboxItem}
          />

          <Collection
            id={activeCategory.id}
            kind="certificates"
            title="Certificates"
            eyebrow="Credentials"
            items={activeCategory.certificates}
            emptyText={activeCategory.certificatesEmpty}
            onAction={playClick}
            onZoom={setLightboxItem}
          />
        </div>
      </div>

      {lightboxItem && (
        <CertificateLightbox item={lightboxItem} onClose={closeLightbox} />
      )}
    </section>
  );
}
