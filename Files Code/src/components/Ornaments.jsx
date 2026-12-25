import { useId } from 'react';

/**
 * Illustrated playing-card back used as a premium placeholder when a project
 * has no preview image yet (and as a decorative element elsewhere).
 * Purely decorative unless `label` is provided.
 */
export function CardBackArt({ className = '', label, showCenter = true }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const patternId = `cb-pattern-${uid}`;
  const glowId = `cb-glow-${uid}`;
  const diamondId = `cb-diamond-${uid}`;
  const a11y = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': 'true' };

  return (
    <svg
      className={className}
      viewBox="0 0 300 420"
      preserveAspectRatio="xMidYMid slice"
      focusable="false"
      {...a11y}
    >
      <defs>
        <pattern
          id={patternId}
          width="34"
          height="34"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="34" height="34" fill="#0e0f15" />
          <path
            d="M17 0 34 17 17 34 0 17Z"
            fill="none"
            stroke="rgba(197,199,206,.24)"
            strokeWidth="1"
          />
          <path
            d="M17 8.5 25.5 17 17 25.5 8.5 17Z"
            fill="none"
            stroke="rgba(197,199,206,.11)"
            strokeWidth="0.8"
          />
          <circle cx="17" cy="17" r="1.6" fill="rgba(184,32,50,.75)" />
          <circle cx="0" cy="0" r="1.6" fill="rgba(184,32,50,.55)" />
          <circle cx="34" cy="0" r="1.6" fill="rgba(184,32,50,.55)" />
          <circle cx="0" cy="34" r="1.6" fill="rgba(184,32,50,.55)" />
          <circle cx="34" cy="34" r="1.6" fill="rgba(184,32,50,.55)" />
        </pattern>
        <radialGradient id={glowId} cx="50%" cy="50%" r="72%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="62%" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.62" />
        </radialGradient>
        <linearGradient id={diamondId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E04356" />
          <stop offset="55%" stopColor="#B82032" />
          <stop offset="100%" stopColor="#741A28" />
        </linearGradient>
      </defs>

      <rect width="300" height="420" fill="#0c0d12" />
      <rect x="7" y="7" width="286" height="406" rx="20" fill={`url(#${patternId})`} />
      <rect width="300" height="420" fill={`url(#${glowId})`} />

      {/* Mirrored borders */}
      <rect
        x="9"
        y="9"
        width="282"
        height="402"
        rx="18"
        fill="none"
        stroke="rgba(197,199,206,.55)"
        strokeWidth="1.4"
      />
      <rect
        x="17"
        y="17"
        width="266"
        height="386"
        rx="12"
        fill="none"
        stroke="rgba(197,199,206,.22)"
        strokeWidth="1"
      />

      {/* Corner indices */}
      <g fill="#C5C7CE" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700">
        <text x="33" y="49" fontSize="22" textAnchor="middle">
          A
        </text>
        <path d="M33 55.5 37 62 33 68.5 29 62Z" fill="#B82032" />
      </g>
      <g transform="rotate(180 60 84)">
        <g fill="#C5C7CE" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700">
          <text x="33" y="49" fontSize="22" textAnchor="middle">
            A
          </text>
          <path d="M33 55.5 37 62 33 68.5 29 62Z" fill="#B82032" />
        </g>
      </g>

      {showCenter && (
        <g transform="translate(150 210)">
          <rect
            x="-76"
            y="-76"
            width="152"
            height="152"
            rx="7"
            transform="rotate(45)"
            fill="#0b0c11"
            stroke="rgba(197,199,206,.62)"
            strokeWidth="1.6"
          />
          <rect
            x="-66"
            y="-66"
            width="132"
            height="132"
            rx="5"
            transform="rotate(45)"
            fill="none"
            stroke="rgba(184,32,50,.78)"
            strokeWidth="1.2"
          />
          <rect
            x="-58"
            y="-58"
            width="116"
            height="116"
            rx="4"
            transform="rotate(45)"
            fill="none"
            stroke="rgba(197,199,206,.24)"
            strokeWidth="1"
          />
          <circle r="46" fill="#0c0d13" stroke="rgba(197,199,206,.55)" strokeWidth="1.5" />
          <circle
            r="39.5"
            fill="none"
            stroke="rgba(197,199,206,.28)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <path
            d="M0 -29 21 0 0 29 -21 0Z"
            fill={`url(#${diamondId})`}
            stroke="rgba(244,241,234,.55)"
            strokeWidth="1"
          />
          <path d="M0 -13 9.5 0 0 13 -9.5 0Z" fill="rgba(244,241,234,.2)" />
          {/* Small radiating ornaments */}
          <g fill="rgba(197,199,206,.66)">
            <circle cx="0" cy="-92" r="2.2" />
            <circle cx="0" cy="92" r="2.2" />
            <circle cx="-92" cy="0" r="2.2" />
            <circle cx="92" cy="0" r="2.2" />
          </g>
          <g fill="none" stroke="rgba(197,199,206,.34)" strokeWidth="1" strokeLinecap="round">
            <path d="M0 -110v7M0 103v7M-110 0h7M103 0h7" />
            <path d="M0 -128v5M0 123v5M-128 0h5M123 0h5" />
          </g>
        </g>
      )}
    </svg>
  );
}

/**
 * Small King playing-card emblem — the primary character motif of the site.
 * Used sparingly (Footer) as a decorative brand signature.
 */
export function KingMark({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `king-grad-${uid}`;
  const bodyId = `king-body-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 120 168"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7F4EE" />
          <stop offset="48%" stopColor="#C5C7CE" />
          <stop offset="100%" stopColor="#7C808B" />
        </linearGradient>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#232733" />
          <stop offset="100%" stopColor="#0E0F15" />
        </linearGradient>
      </defs>
      <rect
        x="2.5"
        y="2.5"
        width="115"
        height="163"
        rx="11"
        fill="#0E0F15"
        stroke={`url(#${gradId})`}
        strokeWidth="1.4"
      />
      <rect
        x="8.5"
        y="8.5"
        width="103"
        height="151"
        rx="7"
        fill="none"
        stroke="rgba(197,199,206,.26)"
      />
      <g
        fill="#F4F1EA"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="700"
        fontSize="22"
        textAnchor="middle"
      >
        <text x="22" y="34">
          K
        </text>
      </g>
      <path d="M22 39.5 25.6 44.4 22 49.3 18.4 44.4Z" fill="#B82032" />
      <g transform="rotate(180 60 84)">
        <g
          fill="#F4F1EA"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="700"
          fontSize="22"
          textAnchor="middle"
        >
          <text x="22" y="34">
            K
          </text>
        </g>
        <path d="M22 39.5 25.6 44.4 22 49.3 18.4 44.4Z" fill="#B82032" />
      </g>

      {/* Crown */}
      <g>
        <path
          d="M34 88 31 62l13 11 16-22 16 22 13-11-3 26z"
          fill={`url(#${bodyId})`}
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M42 72.5h36"
          stroke="rgba(197,199,206,.28)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <rect
          x="34"
          y="88"
          width="52"
          height="9.5"
          rx="2.6"
          fill="#741A28"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
        />
        <path
          d="M60 43v8M56.5 46h7"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="31" cy="62" r="3" fill="#B82032" stroke={`url(#${gradId})`} strokeWidth="1.2" />
        <circle cx="60" cy="51" r="3.2" fill="#B82032" stroke={`url(#${gradId})`} strokeWidth="1.2" />
        <circle cx="89" cy="62" r="3" fill="#B82032" stroke={`url(#${gradId})`} strokeWidth="1.2" />
        <circle cx="45" cy="92.8" r="1.6" fill="#F4F1EA" opacity=".85" />
        <circle cx="60" cy="92.8" r="1.6" fill="#F4F1EA" opacity=".85" />
        <circle cx="75" cy="92.8" r="1.6" fill="#F4F1EA" opacity=".85" />
        <path
          d="M42 108h36M49 114.5h22"
          stroke="rgba(197,199,206,.42)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * Ornamental divider: thin silver line with a small crimson diamond.
 */
export function OrnamentDivider({ className = '' }) {
  return (
    <span className={`ornament-divider ${className}`.trim()} aria-hidden="true">
      <span className="ornament-divider__line" />
      <span className="ornament-divider__gem" />
      <span className="ornament-divider__line" />
    </span>
  );
}
