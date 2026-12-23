interface ReindeerSvgProps {
  className?: string;
  idPrefix?: string;
}

export function ReindeerSvg({
  className = "h-full w-full",
  idPrefix = "reindeer",
}: ReindeerSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-fur`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d99a62" />
          <stop offset=".5" stopColor="#9c6032" />
          <stop offset="1" stopColor="#563014" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-snout`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5cfa6" />
          <stop offset=".5" stopColor="#d6a06e" />
          <stop offset="1" stopColor="#8c5f38" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-antler`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8d4b0" />
          <stop offset=".5" stopColor="#b59462" />
          <stop offset="1" stopColor="#6e532a" />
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
          {/* Antlers */}
          <path
            d="M36 36 C30 22 24 14 20 10 M28 24 L20 26 M32 20 L34 11"
            fill="none"
            stroke={`url(#${idPrefix}-antler)`}
            strokeWidth="4.5"
          />
          <path
            d="M64 36 C70 22 76 14 80 10 M72 24 L80 26 M68 20 L66 11"
            fill="none"
            stroke={`url(#${idPrefix}-antler)`}
            strokeWidth="4.5"
          />
          {/* Ears */}
          <ellipse
            cx="24"
            cy="42"
            rx="10"
            ry="5"
            transform="rotate(-20 24 42)"
            fill={`url(#${idPrefix}-fur)`}
          />
          <ellipse
            cx="76"
            cy="42"
            rx="10"
            ry="5"
            transform="rotate(20 76 42)"
            fill={`url(#${idPrefix}-fur)`}
          />
          {/* Neck/scarf */}
          <path
            d="M34 74 C34 62 66 62 66 74 L68 88 H32 Z"
            fill={`url(#${idPrefix}-fur)`}
          />
          <path d="M35 76 H65" fill="none" stroke="#d93843" strokeWidth="7" />
          <circle cx="50" cy="79" r="4" fill="#f4c542" />
          {/* Head */}
          <ellipse
            cx="50"
            cy="48"
            rx="22"
            ry="20"
            fill={`url(#${idPrefix}-fur)`}
          />
          {/* Snout */}
          <ellipse
            cx="50"
            cy="58"
            rx="16"
            ry="11"
            fill={`url(#${idPrefix}-snout)`}
          />
          {/* Eyes */}
          <circle cx="40" cy="43" r="2.6" fill="#14161a" stroke="none" />
          <circle cx="60" cy="43" r="2.6" fill="#14161a" stroke="none" />
          {/* Bright red nose */}
          <circle cx="50" cy="54" r="6" fill="#e63946" />
          <circle cx="48" cy="52" r="1.8" fill="#fff" opacity=".75" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
