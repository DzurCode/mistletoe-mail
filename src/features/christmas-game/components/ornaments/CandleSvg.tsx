interface CandleSvgProps {
  className?: string;
  idPrefix?: string;
}

export function CandleSvg({
  className = "h-full w-full",
  idPrefix = "candle",
}: CandleSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-wax`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf2" />
          <stop offset=".5" stopColor="#f5ebd1" />
          <stop offset="1" stopColor="#b8aa8a" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-flame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff9c4" />
          <stop offset=".5" stopColor="#ffd23f" />
          <stop offset="1" stopColor="#ff7a1a" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0a6" />
          <stop offset=".5" stopColor="#f4c542" />
          <stop offset="1" stopColor="#a37a14" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="95" rx="34" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <circle cx="50" cy="20" r="18" fill="#fde68a" opacity=".25" />
        <g
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* Candle holder */}
          <ellipse
            cx="50"
            cy="84"
            rx="28"
            ry="7"
            fill={`url(#${idPrefix}-gold)`}
          />
          {/* Wax pillar */}
          <rect
            x="35"
            y="38"
            width="30"
            height="46"
            rx="5"
            fill={`url(#${idPrefix}-wax)`}
          />
          {/* Melted wax drips */}
          <path
            d="M35 42 Q42 52 46 43 Q52 58 56 44 Q61 50 65 42"
            fill={`url(#${idPrefix}-wax)`}
          />
          {/* Wick & flame */}
          <line x1="50" y1="38" x2="50" y2="31" strokeWidth="2.4" />
          <path
            d="M50 10 C58 20 59 31 50 32 C41 31 42 20 50 10 Z"
            fill={`url(#${idPrefix}-flame)`}
          />
          {/* Holly leaves & berries at base */}
          <ellipse
            cx="32"
            cy="83"
            rx="9"
            ry="4.5"
            transform="rotate(-18 32 83)"
            fill="#2b855a"
          />
          <ellipse
            cx="68"
            cy="83"
            rx="9"
            ry="4.5"
            transform="rotate(18 68 83)"
            fill="#2b855a"
          />
          <circle cx="50" cy="84" r="3.5" fill="#d93843" />
          <circle cx="44" cy="85" r="3" fill="#d93843" />
          <circle cx="56" cy="85" r="3" fill="#d93843" />
        </g>
      </g>
    </svg>
  );
}
