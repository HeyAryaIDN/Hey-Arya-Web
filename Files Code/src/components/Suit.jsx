/**
 * Suit glyph component. Red suits (hearts/diamonds) and black suits
 * (spades/clubs) pick up their colours from CSS custom properties so they
 * adapt to dark surfaces (silver spades) and ivory card faces (ink spades).
 */
const SUITS = {
  spade: { glyph: '\u2660', tone: 'black', label: 'Spades' },
  heart: { glyph: '\u2665', tone: 'red', label: 'Hearts' },
  diamond: { glyph: '\u2666', tone: 'red', label: 'Diamonds' },
  club: { glyph: '\u2663', tone: 'black', label: 'Clubs' },
};

export const SUIT_LABELS = Object.fromEntries(
  Object.entries(SUITS).map(([key, value]) => [key, value.label]),
);

export function getSuitGlyph(name) {
  return (SUITS[name] ?? SUITS.spade).glyph;
}

export function Suit({ name = 'spade', className = '', label, ...rest }) {
  const suit = SUITS[name] ?? SUITS.spade;
  const a11y = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': 'true' };
  return (
    <span className={`suit suit--${suit.tone} ${className}`.trim()} {...a11y} {...rest}>
      {suit.glyph}
    </span>
  );
}
