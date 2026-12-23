interface SnowmanSvgProps {
  className?: string;
  idPrefix?: string;
}

export function SnowmanSvg({
  className = "h-full w-full",
  idPrefix = "snowman",
}: SnowmanSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-snow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#eaf2fa" />
          <stop offset="1" stopColor="#a7bdd4" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57a82" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5a6478" />
          <stop offset=".5" stopColor="#262b38" />
          <stop offset="1" stopColor="#12141a" />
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
          {/* Stick arms */}
          <path d="M28 60 L12 46 M17 51 L13 42" fill="none" stroke="#6a4020" strokeWidth="3.2" />
          <path d="M72 60 L88 46 M83 51 L87 42" fill="none" stroke="#6a4020" strokeWidth="3.2" />
          {/* Lower snowball */}
          <circle cx="50" cy="70" r="22" fill={`url(#${idPrefix}-snow)`} />
          {/* Coal buttons */}
          <circle cx="50" cy="66" r="2.5" fill="#14161a" stroke="none" />
          <circle cx="50" cy="76" r="2.5" fill="#14161a" stroke="none" />
          {/* Head */}
          <circle cx="50" cy="40" r="15" fill={`url(#${idPrefix}-snow)`} />
          {/* Scarf */}
          <path
            d="M36 51 Q50 56 64 51 L66 57 Q50 62 34 57 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          <path
            d="M55 56 L62 72 L53 74 L48 57 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          {/* Eyes & carrot nose */}
          <circle cx="44.5" cy="38" r="2.2" fill="#14161a" stroke="none" />
          <circle cx="55.5" cy="38" r="2.2" fill="#14161a" stroke="none" />
          <path d="M50 42 L63 45 L50 47 Z" fill="#ff8a2a" strokeWidth="1.8" />
          {/* Top hat */}
          <rect
            x="33"
            y="24"
            width="34"
            height="5"
            rx="2.5"
            fill={`url(#${idPrefix}-hat)`}
          />
          <rect
            x="39"
            y="9"
            width="22"
            height="16"
            rx="3"
            fill={`url(#${idPrefix}-hat)`}
          />
          <rect
            x="39"
            y="20"
            width="22"
            height="4"
            fill={`url(#${idPrefix}-red)`}
            strokeWidth="1.4"
          />
        </g>
      </g>
    </svg>
  );
}
