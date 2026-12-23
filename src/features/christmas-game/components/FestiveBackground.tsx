import type { CSSProperties } from "react";

const BACKGROUND_STARS = [
  { left: "8%", top: "10%", size: 3, delay: "0s" },
  { left: "22%", top: "18%", size: 2, delay: "0.9s" },
  { left: "37%", top: "8%", size: 2.5, delay: "1.6s" },
  { left: "54%", top: "14%", size: 3, delay: "0.4s" },
  { left: "71%", top: "9%", size: 2, delay: "1.2s" },
  { left: "86%", top: "17%", size: 3, delay: "2.1s" },
  { left: "14%", top: "34%", size: 2, delay: "1.8s" },
  { left: "89%", top: "38%", size: 2.5, delay: "0.7s" },
  { left: "6%", top: "58%", size: 2.5, delay: "1.1s" },
  { left: "92%", top: "62%", size: 2, delay: "2.4s" },
] as const;

export function FestiveBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Warm moonlight glow */}
      <div className="bg-moon-glow absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      {/* Subtle twinkling stars */}
      {BACKGROUND_STARS.map((star, index) => (
        <span
          key={index}
          className="bg-twinkle absolute rounded-full bg-gold-soft"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              "--twinkle-delay": star.delay,
            } as CSSProperties
          }
        />
      ))}

      {/* Distant snowy pine hills silhouette */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute right-0 bottom-0 left-0 h-44 w-full opacity-75 sm:h-56"
      >
        <defs>
          <linearGradient id="bg-hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#143247" />
            <stop offset="1" stopColor="#0b1622" />
          </linearGradient>
          <linearGradient id="bg-hill-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#143d2b" stopOpacity="0.65" />
            <stop offset="1" stopColor="#09131d" />
          </linearGradient>
        </defs>
        <path
          d="M0 220 Q240 135 520 195 T1040 175 T1440 205 L1440 320 L0 320 Z"
          fill="url(#bg-hill-far)"
        />
        <path
          d="M0 255 Q360 190 720 245 T1440 230 L1440 320 L0 320 Z"
          fill="url(#bg-hill-near)"
        />
      </svg>
    </div>
  );
}
