interface GingerbreadSvgProps {
  className?: string;
  idPrefix?: string;
}

export function GingerbreadSvg({
  className = "h-full w-full",
  idPrefix = "gingerbread",
}: GingerbreadSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-cookie`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8a768" />
          <stop offset=".5" stopColor="#bf7132" />
          <stop offset="1" stopColor="#753d14" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f57a82" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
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
          {/* Gingerbread body */}
          <path
            d="M50 11 C61 11 68 18 68 28 C68 33 65 37 62 40 L83 40 A7 7 0 0 1 83 54 H63 L66 64 L72 82 A7.5 7.5 0 0 1 58 86 L50 68 L42 86 A7.5 7.5 0 0 1 28 82 L34 64 L37 54 H17 A7 7 0 0 1 17 40 H38 C35 37 32 33 32 28 C32 18 39 11 50 11 Z"
            fill={`url(#${idPrefix}-cookie)`}
          />
          {/* White frosting squiggles */}
          <path
            d="M19 42 Q22 47 19 52 M81 42 Q78 47 81 52 M31 76 Q36 73 41 78 M59 78 Q64 73 69 76"
            fill="none"
            stroke="#fff"
            strokeWidth="2.6"
          />
          {/* Face */}
          <circle cx="43.5" cy="24" r="2.6" fill="#fff" stroke="none" />
          <circle cx="56.5" cy="24" r="2.6" fill="#fff" stroke="none" />
          <circle cx="43.5" cy="24" r="1.3" fill="#14161a" stroke="none" />
          <circle cx="56.5" cy="24" r="1.3" fill="#14161a" stroke="none" />
          <path
            d="M44 31 Q50 36 56 31"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
          />
          {/* Red bow tie */}
          <path
            d="M49 42 L39 37 V47 Z M51 42 L61 37 V47 Z"
            fill={`url(#${idPrefix}-red)`}
            strokeWidth="1.8"
          />
          <circle cx="50" cy="42" r="3" fill={`url(#${idPrefix}-red)`} strokeWidth="1.6" />
          {/* Candy buttons */}
          <circle cx="50" cy="54" r="3.2" fill="#2bb673" strokeWidth="1.5" />
          <circle cx="50" cy="63" r="3.2" fill={`url(#${idPrefix}-red)`} strokeWidth="1.5" />
          {/* Specular highlight */}
          <path
            d="M40 18 Q48 14 57 17"
            fill="none"
            stroke="#ffe0b5"
            strokeWidth="2.2"
            opacity=".6"
          />
        </g>
      </g>
    </svg>
  );
}
