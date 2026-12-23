interface SantaSvgProps {
  className?: string;
  idPrefix?: string;
}

export function SantaSvg({
  className = "h-full w-full",
  idPrefix = "santa",
}: SantaSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57c85" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe1c9" />
          <stop offset=".5" stopColor="#f5be95" />
          <stop offset="1" stopColor="#b57d57" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-white`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#eef2f6" />
          <stop offset="1" stopColor="#9aa7b4" />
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
          {/* Red coat shoulders */}
          <path
            d="M20 88 C20 71 32 64 50 64 C68 64 80 71 80 88 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          {/* Face */}
          <circle cx="50" cy="48" r="22" fill={`url(#${idPrefix}-skin)`} />
          {/* Rosy cheeks */}
          <circle cx="38" cy="52" r="4" fill="#f0757e" opacity=".65" stroke="none" />
          <circle cx="62" cy="52" r="4" fill="#f0757e" opacity=".65" stroke="none" />
          {/* Fluffy beard */}
          <path
            d="M27 52 C25 70 36 86 50 86 C64 86 75 70 73 52 C67 56 60 55 50 56 C40 55 33 56 27 52 Z"
            fill={`url(#${idPrefix}-white)`}
          />
          {/* Mustache */}
          <path
            d="M50 54 C42 50 33 54 33 60 C39 62 46 60 50 57 C54 60 61 62 67 60 C67 54 58 50 50 54 Z"
            fill={`url(#${idPrefix}-white)`}
          />
          {/* Eyes and nose */}
          <circle cx="42" cy="45" r="2.6" fill="#14161a" stroke="none" />
          <circle cx="58" cy="45" r="2.6" fill="#14161a" stroke="none" />
          <circle cx="50" cy="51" r="3.6" fill={`url(#${idPrefix}-red)`} />
          {/* Hat */}
          <path
            d="M25 36 C28 16 47 10 66 16 C75 19 80 26 82 34 L72 34 C66 26 57 25 50 26 C39 27 31 32 25 36 Z"
            fill={`url(#${idPrefix}-red)`}
          />
          {/* Hat fur brim */}
          <rect
            x="23"
            y="31"
            width="52"
            height="11"
            rx="5.5"
            fill={`url(#${idPrefix}-white)`}
          />
          {/* Pom-pom */}
          <circle cx="83" cy="34" r="6.5" fill={`url(#${idPrefix}-white)`} />
          {/* Specular highlight on hat */}
          <path
            d="M36 22 Q48 16 61 19"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            opacity=".7"
          />
          {/* Soft lower shade */}
          <path
            d="M34 74 Q50 85 66 74 Q55 86 34 74 Z"
            fill="#000"
            opacity=".18"
            stroke="none"
          />
        </g>
      </g>
    </svg>
  );
}
