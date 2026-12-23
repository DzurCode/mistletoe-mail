interface BaubleSvgProps {
  className?: string;
  idPrefix?: string;
}

export function BaubleSvg({
  className = "h-full w-full",
  idPrefix = "bauble",
}: BaubleSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${idPrefix}-red`} cx="35%" cy="32%" r="70%">
          <stop offset="0" stopColor="#ff949c" />
          <stop offset=".45" stopColor="#d93843" />
          <stop offset="1" stopColor="#7a151c" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0a6" />
          <stop offset=".5" stopColor="#f4c542" />
          <stop offset="1" stopColor="#a37a14" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="95" rx="34" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <g
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* Hanging ring */}
          <circle
            cx="50"
            cy="15"
            r="6"
            fill="none"
            stroke={`url(#${idPrefix}-gold)`}
            strokeWidth="3.5"
          />
          {/* Cap */}
          <rect
            x="41"
            y="19"
            width="18"
            height="10"
            rx="3"
            fill={`url(#${idPrefix}-gold)`}
          />
          {/* Sphere */}
          <circle cx="50" cy="58" r="32" fill={`url(#${idPrefix}-red)`} />
          {/* Decorative gold band */}
          <path
            d="M19 56 Q50 68 81 56"
            fill="none"
            stroke="#f4c542"
            strokeWidth="5"
          />
          <path
            d="M20 50 Q50 62 80 50"
            fill="none"
            stroke="#fde68a"
            strokeWidth="2"
          />
          {/* Specular shine */}
          <ellipse
            cx="36"
            cy="42"
            rx="7"
            ry="4"
            transform="rotate(-35 36 42)"
            fill="#fff"
            opacity=".65"
            stroke="none"
          />
        </g>
      </g>
    </svg>
  );
}
