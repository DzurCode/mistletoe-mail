interface TurkeySvgProps {
  className?: string;
  idPrefix?: string;
}

export function TurkeySvg({
  className = "h-full w-full",
  idPrefix = "turkey",
}: TurkeySvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-roast`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0a85a" />
          <stop offset=".5" stopColor="#c76e24" />
          <stop offset="1" stopColor="#753a0e" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-plate`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5f8fb" />
          <stop offset=".5" stopColor="#cfd8e3" />
          <stop offset="1" stopColor="#7e8c9c" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ae096" />
          <stop offset=".5" stopColor="#35a858" />
          <stop offset="1" stopColor="#1c6131" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-frill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#f2ede4" />
          <stop offset="1" stopColor="#b0a89b" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="95" rx="40" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <g
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* Serving platter */}
          <ellipse
            cx="50"
            cy="74"
            rx="42"
            ry="13"
            fill={`url(#${idPrefix}-plate)`}
          />
          {/* Garnish leaves */}
          <ellipse
            cx="23"
            cy="69"
            rx="9"
            ry="5"
            transform="rotate(-15 23 69)"
            fill={`url(#${idPrefix}-leaf)`}
          />
          <ellipse
            cx="77"
            cy="69"
            rx="9"
            ry="5"
            transform="rotate(15 77 69)"
            fill={`url(#${idPrefix}-leaf)`}
          />
          {/* Drumstick bone & paper frill */}
          <path
            d="M66 53 L82 40"
            fill="none"
            stroke="#14161a"
            strokeWidth="8"
          />
          <path
            d="M66 53 L82 40"
            fill="none"
            stroke="#f5efe6"
            strokeWidth="4"
          />
          <path
            d="M78 34 L88 33 L86 44 L76 43 Z"
            fill={`url(#${idPrefix}-frill)`}
          />
          {/* Main roasted body */}
          <path
            d="M18 66 C18 41 34 30 52 32 C68 33 78 46 77 64 C76 74 63 77 48 77 C30 77 18 74 18 66 Z"
            fill={`url(#${idPrefix}-roast)`}
          />
          {/* Front drumstick */}
          <ellipse
            cx="60"
            cy="58"
            rx="14"
            ry="10"
            transform="rotate(-22 60 58)"
            fill={`url(#${idPrefix}-roast)`}
          />
          {/* Glossy glaze highlight */}
          <path
            d="M31 44 Q43 37 56 41"
            fill="none"
            stroke="#ffe1b0"
            strokeWidth="3.5"
            opacity=".8"
          />
          {/* Cherry garnish */}
          <circle cx="30" cy="73" r="4" fill="#d93843" />
          <circle cx="70" cy="73" r="4" fill="#d93843" />
          {/* Soft underside shadow */}
          <path
            d="M22 67 Q48 79 74 66 Q58 76 22 67 Z"
            fill="#000"
            opacity=".22"
            stroke="none"
          />
        </g>
      </g>
    </svg>
  );
}
