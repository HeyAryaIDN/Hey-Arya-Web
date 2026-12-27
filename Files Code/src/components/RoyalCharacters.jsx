import { useId } from 'react';

/**
 * Royal playing-card characters used as decorative, layered section motifs.
 *
 * King reuses the project's supplied high-resolution court-card portrait.
 * Queen, Jack and Joker are vector court cards drawn in the same ivory /
 * black ink / gold / crimson language, with the classic double-headed
 * (mirrored) composition of traditional playing cards.
 *
 * Purely decorative — never interactive, never a link or button.
 */

const SUIT_PATHS = {
  heart:
    'M0 8C-2 2 -10 -2 -10 4C-10 9 -4 13 0 18C4 13 10 9 10 4C10 -2 2 2 0 8Z',
  diamond: 'M0 -10L8 0L0 10L-8 0Z',
  spade:
    'M0 -11C-4 -4 -11 0 -11 6C-11 11 -6 13 -2 10C-2 14 2 14 2 10C6 13 11 11 11 6C11 0 4 -4 0 -11Z',
  club: '',
};

function CornerIndex({ x, y, rank, suit, flip = false }) {
  return (
    <g transform={`translate(${x} ${y})${flip ? ' rotate(180)' : ''}`}>
      <text
        x="0"
        y="0"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="25"
        fill="#14151B"
      >
        {rank}
      </text>
      {suit === 'joker' ? (
        <path
          d="M0 15 3.6 22 11 22 5 27 7.5 34 0 29.6 -7.5 34 -5 27 -11 22 -3.6 22Z"
          fill="#B82032"
          transform="translate(0 12) scale(0.8)"
        />
      ) : (
        <g transform={`translate(0 31) scale(1.15)`}>
          {suit === 'club' ? (
            <g fill="#14151B">
              <circle cx="0" cy="-5" r="5" />
              <circle cx="-5.5" cy="3" r="5" />
              <circle cx="5.5" cy="3" r="5" />
              <path d="M-2.5 7h5l2 9h-9z" />
            </g>
          ) : (
            <path d={SUIT_PATHS[suit]} fill={suit === 'heart' || suit === 'diamond' ? '#B82032' : '#14151B'} />
          )}
        </g>
      )}
    </g>
  );
}

const INK = '#14151B';
const GOLD = '#E2B44B';
const GOLD_DARK = '#B8862C';
const CRIMSON = '#B82032';
const IVORY = '#F7F4EC';
const SILVER = '#C5C7CE';

function QueenFigure() {
  return (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      {/* Crown */}
      <path
        d="M78 146 70 96l18 16 17-31 17 31 18-16-8 50z"
        fill={GOLD}
      />
      <path d="M76 132h68" stroke={GOLD_DARK} strokeWidth="2" />
      <path d="M78 146h64v10H78z" fill={CRIMSON} />
      <circle cx="70" cy="96" r="4" fill={CRIMSON} />
      <circle cx="105" cy="81" r="4.6" fill={CRIMSON} />
      <circle cx="140" cy="96" r="4" fill={CRIMSON} />
      <path d="M105 60v14M100 65h10" strokeWidth="2.2" />
      {/* Hair + face */}
      <path
        d="M78 152c-8 22 -18 36 -12 56 10 -4 14 -12 16 -24M132 152c8 22 18 36 12 56 -10 -4 -14 -12 -16 -24"
        fill={SILVER}
      />
      <path
        d="M80 155c0 32 10 50 25 50s25 -18 25 -50c0 -12 -10 -18 -25 -18s-25 6 -25 18z"
        fill={IVORY}
      />
      <path d="M88 172c5 -3 10 -3 14 0M108 172c4 -3 9 -3 14 0" strokeWidth="2" />
      <path d="M95 179c2 3 5 3 7 0M112 179c2 3 5 3 7 0" fill="none" />
      <path d="M105 182c-2 8 -1 12 2 13" fill="none" strokeWidth="1.8" />
      <path d="M98 194c4 3 10 3 14 0" fill="none" strokeWidth="2" />
      <path d="M78 154c8 -6 17 -9 27 -9s19 3 27 9" fill="none" stroke={GOLD_DARK} strokeWidth="2.5" />
      {/* Gown & sleeves */}
      <path
        d="M58 210c12 -16 28 -24 47 -24s35 8 47 24l24 62 -22 12 -10 -24 -8 72H74l-8 -72 -10 24 -22 -12z"
        fill={INK}
      />
      <path d="M105 186 62 214l43 78 43 -78z" fill={CRIMSON} strokeWidth="2" />
      <path d="M105 196 78 216l27 50 27 -50z" fill={IVORY} strokeWidth="1.6" />
      <path d="M105 222 92 240l13 22 13 -22z" fill={GOLD} strokeWidth="1.6" />
      <path d="M44 246c16 -4 28 2 36 16l-22 14 -22 -14z" fill={GOLD} />
      <path d="M166 246c-16 -4 -28 2 -36 16l22 14 22 -14z" fill={GOLD} />
      {/* Heart emblem + rose */}
      <path
        d="M105 254c-3 -8 -16 -9 -16 0 0 7 10 13 16 19 6 -6 16 -12 16 -19 0 -9 -13 -8 -16 0z"
        fill={CRIMSON}
        strokeWidth="1.8"
      />
      <path d="M68 258c6 -6 14 -6 20 0 -6 8 -14 8 -20 0z" fill={IVORY} strokeWidth="1.6" />
      <circle cx="78" cy="256" r="5" fill={CRIMSON} strokeWidth="1.6" />
      <path d="M40 278 26 320" strokeWidth="5" stroke={GOLD_DARK} />
      <path
        d="M44 272c-10 -2 -17 5 -15 14 9 3 17 -4 15 -14z"
        fill={IVORY}
        strokeWidth="1.6"
      />
      <circle cx="43" cy="272" r="5" fill={CRIMSON} strokeWidth="1.5" />
      {/* Gold trim */}
      <path d="M66 292h78" stroke={GOLD} strokeWidth="3" />
      <path d="M74 304h62" stroke={GOLD} strokeWidth="1.6" />
      <g fill={IVORY} stroke="none">
        <circle cx="90" cy="252" r="2" />
        <circle cx="120" cy="252" r="2" />
        <circle cx="105" cy="286" r="2.4" />
      </g>
    </g>
  );
}

function JackFigure() {
  return (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      {/* Plumed cap */}
      <path d="M74 132c6 -32 48 -40 62 -14l-4 20z" fill={CRIMSON} />
      <path d="M128 114c16 -18 36 -16 40 -4 -14 -2 -24 4 -30 14z" fill={IVORY} />
      <path d="M74 130h64v12H74z" fill={GOLD} />
      <path d="M74 134h64" stroke={GOLD_DARK} strokeWidth="1.6" />
      {/* Face */}
      <path
        d="M83 143c0 28 9 44 22 44s22 -16 22 -44c0 -10 -9 -14 -22 -14s-22 4 -22 14z"
        fill={IVORY}
      />
      <path d="M91 162c5 -2 10 -2 14 0M107 162c5 -2 10 -2 14 0" strokeWidth="2" />
      <path d="M98 168c2 2 5 2 7 0M113 168c2 2 5 2 7 0" fill="none" />
      <path d="M105 170c-2 7 -1 11 2 12" fill="none" strokeWidth="1.8" />
      <path d="M98 181c4 2 10 2 14 0" fill="none" strokeWidth="2" />
      <path d="M83 145c8 -6 14 -8 22 -8s14 2 22 8" fill="none" stroke={INK} />
      {/* Tunic */}
      <path
        d="M58 202c10 -14 26 -21 47 -21s37 7 47 21l22 62 -20 12 -12 -26 -8 70H76l-8 -70 -12 26 -20 -12z"
        fill={INK}
      />
      <path d="M105 181 64 206l41 84 41 -84z" fill={IVORY} strokeWidth="1.8" />
      <path d="M105 192 80 210l25 52 25 -52z" fill={CRIMSON} strokeWidth="1.6" />
      <path d="M105 218 93 236l12 20 12 -20z" fill={GOLD} strokeWidth="1.6" />
      {/* Diamond motifs on chest */}
      <g fill={GOLD} strokeWidth="1.4">
        <path d="M105 258 113 269 105 280 97 269Z" />
        <path d="M77 232 82 239 77 246 72 239Z" />
        <path d="M133 232 138 239 133 246 128 239Z" />
      </g>
      {/* Sword + shield */}
      <path d="M164 136 172 152 172 274 164 288 156 274 156 152Z" fill={SILVER} strokeWidth="2" />
      <path d="M164 140v138" stroke={INK} strokeWidth="1.2" />
      <path d="M142 272h44v9h-44z" fill={GOLD} />
      <path d="M164 281v22" strokeWidth="5" stroke={GOLD_DARK} />
      <path d="M38 246h44v42c0 18 -22 30 -22 30s-22 -12 -22 -30z" fill={GOLD} />
      <path d="M46 254h28v32c0 12 -14 20 -14 20s-14 -8 -14 -20z" fill={CRIMSON} strokeWidth="1.6" />
      <path d="M60 264 68 274 60 284 52 274Z" fill={IVORY} strokeWidth="1.6" />
      <path d="M66 292h78" stroke={GOLD} strokeWidth="3" />
    </g>
  );
}

function JokerFigure() {
  return (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      {/* Three-point jester crown with bells */}
      <path
        d="M72 152C54 122 48 96 60 78c8 18 18 28 30 32 4 -22 14 -42 22 -56 8 14 18 34 22 56 12 -4 22 -14 30 -32 12 18 6 44 -12 74z"
        fill={CRIMSON}
      />
      <path d="M72 152h76v12H72z" fill={GOLD} />
      <circle cx="60" cy="78" r="6" fill={GOLD} />
      <circle cx="112" cy="54" r="7" fill={GOLD} />
      <circle cx="164" cy="78" r="6" fill={GOLD} />
      <path d="M74 158c-8 16 -14 28 -10 44 8 -4 13 -10 16 -20M150 158c8 16 14 28 10 44 -8 -4 -13 -10 -16 -20" fill={SILVER} />
      {/* Face */}
      <path
        d="M80 162c0 30 12 48 32 48s32 -18 32 -48c0 -12 -14 -18 -32 -18s-32 6 -32 18z"
        fill={IVORY}
      />
      <path d="M90 180c6 -6 14 -6 20 0M110 180c6 -6 14 -6 20 0" fill="none" strokeWidth="2.6" />
      <circle cx="100" cy="181" r="2.6" fill={INK} stroke="none" />
      <circle cx="120" cy="181" r="2.6" fill={INK} stroke="none" />
      <path d="M112 185 104 202 120 202Z" fill={GOLD} strokeWidth="1.8" />
      <path d="M92 209c12 10 32 10 44 0" fill="none" strokeWidth="2.6" />
      <path d="M96 210c8 5 20 5 28 0" fill="none" strokeWidth="1.4" />
      {/* Ruffled collar */}
      <path
        d="M64 214 76 206 88 218 100 206 112 218 124 206 136 218 148 206 160 214 152 234H72Z"
        fill={IVORY}
        strokeWidth="2"
      />
      {/* Motley costume (split black / crimson) */}
      <path
        d="M60 232c14 -12 28 -18 52 -18s38 6 52 18l20 58 -20 12 -10 -22 -8 70H78l-8 -70 -10 22 -20 -12z"
        fill={INK}
      />
      <path d="M112 214 164 232l-6 58 -14 -22 -8 70h-24z" fill={CRIMSON} strokeWidth="1.8" />
      <path d="M60 232 36 290l20 12 10 -22 8 70h24l-18 -94z" fill={INK} />
      <g fill={GOLD} strokeWidth="1.5">
        <path d="M88 248 93 256 88 264 83 256Z" />
        <path d="M132 248 137 256 132 264 127 256Z" />
        <path d="M112 262 120 272 112 282 104 272Z" />
        <circle cx="88" cy="284" r="3" />
        <circle cx="136" cy="284" r="3" />
      </g>
      {/* Jester bauble */}
      <path d="M158 250c14 -10 26 -4 28 10" fill="none" stroke={GOLD_DARK} strokeWidth="3" />
      <circle cx="186" cy="264" r="11" fill={GOLD} />
      <circle cx="182" cy="261" r="3" fill={CRIMSON} stroke="none" />
      <path d="M180 276 186 286 192 276" fill={IVORY} strokeWidth="1.6" />
      <path d="M66 292h88" stroke={GOLD} strokeWidth="3" />
    </g>
  );
}

const FIGURES = {
  queen: { rank: 'Q', suit: 'heart', Figure: QueenFigure },
  jack: { rank: 'J', suit: 'diamond', Figure: JackFigure },
  joker: { rank: 'JOKER', suit: 'joker', Figure: JokerFigure },
};

function VectorCourtCard({ character, className }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const figId = `royal-figure-${character}-${uid}`;
  const clipId = `royal-clip-${character}-${uid}`;
  const { rank, suit, Figure } = FIGURES[character];

  return (
    <svg
      className={className}
      viewBox="0 0 300 450"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="34" y="38" width="232" height="374" rx="2" />
        </clipPath>
        <g id={figId}>
          <Figure />
        </g>
      </defs>

      {/* Ivory card body + black hairline frame */}
      <rect x="1.5" y="1.5" width="297" height="447" rx="18" fill={IVORY} stroke={INK} strokeWidth="2" />
      <rect x="9" y="9" width="282" height="432" rx="12" fill="none" stroke="rgba(20,21,27,.16)" strokeWidth="1" />
      <rect x="34" y="38" width="232" height="374" fill="none" stroke={INK} strokeWidth="2.4" />

      {/* Mirrored double-headed court composition */}
      <g clipPath={`url(#${clipId})`}>
        <use href={`#${figId}`} />
        <use href={`#${figId}`} transform="rotate(180 150 225)" />
        <path d="M34 225h232" stroke={INK} strokeWidth="1.4" opacity=".65" />
        <path d="M34 221h232M34 229h232" stroke={GOLD} strokeWidth="1" opacity=".55" />
      </g>

      <CornerIndex x={20} y={34} rank={rank} suit={suit} />
      <CornerIndex x={280} y={416} rank={rank} suit={suit} flip />
    </svg>
  );
}

export function RoyalCharacter({ character, className = '' }) {
  if (character === 'king') {
    return (
      <img
        className={`royal-character__art ${className}`.trim()}
        src="/media/cards/ace-of-spades-king-portrait.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    );
  }
  return <VectorCourtCard character={character} className={`royal-character__art ${className}`.trim()} />;
}
