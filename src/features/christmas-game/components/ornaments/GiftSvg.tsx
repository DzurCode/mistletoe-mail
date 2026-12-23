interface GiftSvgProps {
  className?: string;
  idPrefix?: string;
}

export function GiftSvg({
  className = "h-full w-full",
  idPrefix = "gift",
}: GiftSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-box`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57a82" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-lid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff949b" />
          <stop offset=".5" stopColor="#e84550" />
          <stop offset="1" stopColor="#94222a" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ribbon`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0a6" />
          <stop offset=".5" stopColor="#f4c542" />
          <stop offset="1" stopColor="#a37a14" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="95" rx="38" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <g
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* Gift box body */}
          <rect
            x="20"
            y="44"
            width="60"
            height="44"
            rx="6"
            fill={`url(#${idPrefix}-box)`}
          />
          {/* Vertical ribbon on body */}
          <rect
            x="43"
            y="44"
            width="14"
            height="44"
            fill={`url(#${idPrefix}-ribbon)`}
          />
          {/* Lid */}
          <rect
            x="15"
            y="32"
            width="70"
            height="16"
            rx="5"
            fill={`url(#${idPrefix}-lid)`}
          />
          {/* Ribbon on lid */}
          <rect
            x="43"
            y="32"
            width="14"
            height="16"
            fill={`url(#${idPrefix}-ribbon)`}
          />
          {/* Bow loops */}
          <path
            d="M49 32 C34 32 23 22 29 14 C34 8 46 18 49 32 Z"
            fill={`url(#${idPrefix}-ribbon)`}
          />
          <path
            d="M51 32 C66 32 77 22 71 14 C66 8 54 18 51 32 Z"
            fill={`url(#${idPrefix}-ribbon)`}
          />
          {/* Bow knot */}
          <circle cx="50" cy="30" r="6" fill={`url(#${idPrefix}-ribbon)`} />
          {/* Specular highlight */}
          <path
            d="M22 37 L38 37"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            opacity=".65"
          />
          {/* Side shadow */}
          <path
            d="M66 48 L80 48 L80 86 L66 88 Z"
            fill="#000"
            opacity=".2"
            stroke="none"
          />
        </g>
      </g>
    </svg>
  );
}
