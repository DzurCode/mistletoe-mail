interface HotChocolateSvgProps {
  className?: string;
  idPrefix?: string;
}

export function HotChocolateSvg({
  className = "h-full w-full",
  idPrefix = "cocoa",
}: HotChocolateSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-mug`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57a82" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cocoa`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a5230" />
          <stop offset=".5" stopColor="#5c3118" />
          <stop offset="1" stopColor="#33180a" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cream`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#fff4e4" />
          <stop offset="1" stopColor="#cfc0aa" />
        </linearGradient>
      </defs>
      <ellipse cx="48" cy="95" rx="34" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <g
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* Steam wisps */}
          <path
            d="M38 22 Q34 15 40 10 M52 20 Q48 13 54 8"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2.4"
            opacity=".75"
          />
          {/* Mug handle */}
          <path
            d="M68 48 C86 48 86 74 68 74"
            fill="none"
            stroke="#14161a"
            strokeWidth="11"
          />
          <path
            d="M68 48 C86 48 86 74 68 74"
            fill="none"
            stroke="#d93843"
            strokeWidth="5"
          />
          {/* Mug body */}
          <path
            d="M22 40 H70 V76 C70 86 60 90 46 90 C32 90 22 86 22 76 Z"
            fill={`url(#${idPrefix}-mug)`}
          />
          {/* Cocoa rim */}
          <ellipse
            cx="46"
            cy="40"
            rx="24"
            ry="8"
            fill={`url(#${idPrefix}-cocoa)`}
          />
          {/* Marshmallows */}
          <rect
            x="32"
            y="32"
            width="12"
            height="10"
            rx="3"
            fill={`url(#${idPrefix}-cream)`}
          />
          <rect
            x="46"
            y="30"
            width="12"
            height="10"
            rx="3"
            fill={`url(#${idPrefix}-cream)`}
          />
          <rect
            x="40"
            y="36"
            width="11"
            height="9"
            rx="3"
            fill={`url(#${idPrefix}-cream)`}
          />
          {/* Mug highlight & snowflake dot */}
          <path
            d="M29 52 V76"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            opacity=".5"
          />
          <circle cx="46" cy="65" r="5" fill="#fff3c4" strokeWidth="1.6" />
        </g>
      </g>
    </svg>
  );
}
