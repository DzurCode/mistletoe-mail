interface CandyCaneSvgProps {
  className?: string;
  idPrefix?: string;
}

export function CandyCaneSvg({
  className = "h-full w-full",
  idPrefix = "candycane",
}: CandyCaneSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-white`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#f3f6fa" />
          <stop offset="1" stopColor="#b9c3d0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff7c84" />
          <stop offset=".5" stopColor="#d93843" />
          <stop offset="1" stopColor="#851d24" />
        </linearGradient>
        <clipPath id={`${idPrefix}-clip`}>
          <path d="M32 42 C32 24 44 14 58 14 C72 14 80 24 80 38 V82 A8 8 0 0 1 64 82 V38 C64 32 61 29 56 29 C51 29 48 33 48 42 A8 8 0 0 1 32 42 Z" />
        </clipPath>
      </defs>
      <ellipse cx="56" cy="95" rx="28" ry="4" fill="#000" opacity=".22" />
      <g transform="translate(0 -1)">
        <g clipPath={`url(#${idPrefix}-clip)`}>
          <rect x="0" y="0" width="100" height="100" fill={`url(#${idPrefix}-white)`} />
          <g fill={`url(#${idPrefix}-red)`}>
            <polygon points="24,38 54,8 66,8 24,50" />
            <polygon points="56,30 88,16 88,28 56,42" />
            <polygon points="60,48 88,36 88,48 60,60" />
            <polygon points="60,66 88,54 88,66 60,78" />
            <polygon points="60,84 88,72 88,84 60,96" />
          </g>
        </g>
        <path
          d="M32 42 C32 24 44 14 58 14 C72 14 80 24 80 38 V82 A8 8 0 0 1 64 82 V38 C64 32 61 29 56 29 C51 29 48 33 48 42 A8 8 0 0 1 32 42 Z"
          fill="none"
          stroke="#14161a"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M38 35 C40 24 48 19 58 19"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity=".75"
        />
      </g>
    </svg>
  );
}
