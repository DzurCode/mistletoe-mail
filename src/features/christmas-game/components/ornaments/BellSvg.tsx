interface BellSvgProps {
  className?: string;
  idPrefix?: string;
}

export function BellSvg({
  className = "h-full w-full",
  idPrefix = "bell",
}: BellSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".5" stopColor="#f4c542" />
          <stop offset="1" stopColor="#a37212" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57a82" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="95" rx="36" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <g
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <circle cx="50" cy="80" r="8" fill={`url(#${idPrefix}-gold)`} />
          <path
            d="M50 22 C31 22 25 40 24 58 C23 68 15 74 15 78 H85 C85 74 77 68 76 58 C75 40 69 22 50 22 Z"
            fill={`url(#${idPrefix}-gold)`}
          />
          <ellipse
            cx="50"
            cy="78"
            rx="35"
            ry="5"
            fill={`url(#${idPrefix}-gold)`}
          />
          {/* Red ribbon bow at top */}
          <path
            d="M49 24 C34 12 22 20 28 29 C34 35 45 30 49 24 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          <path
            d="M51 24 C66 12 78 20 72 29 C66 35 55 30 51 24 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          <circle cx="50" cy="24" r="5.5" fill={`url(#${idPrefix}-red)`} />
          <path
            d="M34 38 Q30 52 28 66"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            opacity=".65"
          />
          <path
            d="M64 29 Q72 48 78 75 L64 75 Q64 50 64 29 Z"
            fill="#000"
            opacity=".16"
            stroke="none"
          />
        </g>
      </g>
    </svg>
  );
}
