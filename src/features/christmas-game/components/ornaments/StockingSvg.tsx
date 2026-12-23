interface StockingSvgProps {
  className?: string;
  idPrefix?: string;
}

export function StockingSvg({
  className = "h-full w-full",
  idPrefix = "stocking",
}: StockingSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57a82" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-white`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#eef2f6" />
          <stop offset="1" stopColor="#a9b5c2" />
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
          {/* Hanging loop */}
          <path d="M24 14 Q16 8 22 4 Q28 4 28 14" fill="none" strokeWidth="3" />
          {/* Main stocking */}
          <path
            d="M26 24 H58 V58 C68 62 82 68 82 78 C82 88 72 91 58 91 H34 C24 91 22 83 24 72 L26 24 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          {/* Heel & toe accents */}
          <path
            d="M71 67 C80 71 82 82 74 88 C66 86 64 74 71 67 Z"
            fill={`url(#${idPrefix}-white)`}
          />
          {/* Plush top cuff */}
          <rect
            x="22"
            y="12"
            width="40"
            height="16"
            rx="6"
            fill={`url(#${idPrefix}-white)`}
          />
          {/* Highlight */}
          <path
            d="M32 36 V68"
            fill="none"
            stroke="#fff"
            strokeWidth="2.8"
            opacity=".5"
          />
        </g>
      </g>
    </svg>
  );
}
