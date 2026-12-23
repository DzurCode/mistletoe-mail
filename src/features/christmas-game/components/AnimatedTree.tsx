"use client";

import { useState, type CSSProperties, type RefObject } from "react";
import type { GameOrnament } from "@/features/christmas-game/types";
import { OrnamentGraphic } from "./ornaments/OrnamentGraphic";

interface AnimatedTreeProps {
  ornaments: GameOrnament[];
  containerRef?: RefObject<HTMLDivElement | null>;
}

interface AnchorPoint {
  leftPct: number;
  topPct: number;
}

// 12 balanced ornament positions across the 3 evergreen tiers (percentage coordinates)
const ORNAMENT_ANCHORS: readonly AnchorPoint[] = [
  // Top tier (2)
  { leftPct: 43, topPct: 26 },
  { leftPct: 58, topPct: 30 },
  // Middle tier (4)
  { leftPct: 34, topPct: 42 },
  { leftPct: 50, topPct: 40 },
  { leftPct: 66, topPct: 44 },
  { leftPct: 42, topPct: 54 },
  // Bottom tier (6)
  { leftPct: 59, topPct: 55 },
  { leftPct: 26, topPct: 65 },
  { leftPct: 41, topPct: 68 },
  { leftPct: 56, topPct: 69 },
  { leftPct: 73, topPct: 66 },
  { leftPct: 49, topPct: 78 },
];

const STRING_LIGHTS = [
  { cx: 155, cy: 132, fill: "#f4c542", delay: "3.7s" },
  { cx: 202, cy: 140, fill: "#ef535d", delay: "4.1s" },
  { cx: 136, cy: 195, fill: "#60d5f5", delay: "3.9s" },
  { cx: 180, cy: 204, fill: "#f4c542", delay: "4.3s" },
  { cx: 224, cy: 196, fill: "#ef535d", delay: "3.8s" },
  { cx: 112, cy: 274, fill: "#f4c542", delay: "4.2s" },
  { cx: 154, cy: 286, fill: "#ef535d", delay: "3.75s" },
  { cx: 205, cy: 285, fill: "#60d5f5", delay: "4.4s" },
  { cx: 248, cy: 274, fill: "#f4c542", delay: "4.0s" },
  { cx: 132, cy: 334, fill: "#60d5f5", delay: "4.15s" },
  { cx: 182, cy: 342, fill: "#ef535d", delay: "3.85s" },
  { cx: 232, cy: 333, fill: "#f4c542", delay: "4.35s" },
] as const;

const SNOWFLAKES = [
  { cx: 28, r: 3.2, delay: "3.8s", duration: "6.6s" },
  { cx: 64, r: 2.4, delay: "5.2s", duration: "7.8s" },
  { cx: 98, r: 3.5, delay: "4.3s", duration: "6.2s" },
  { cx: 142, r: 2.2, delay: "6.0s", duration: "8.0s" },
  { cx: 184, r: 3.0, delay: "4.7s", duration: "7.1s" },
  { cx: 226, r: 2.6, delay: "5.6s", duration: "6.8s" },
  { cx: 268, r: 3.4, delay: "4.0s", duration: "7.4s" },
  { cx: 306, r: 2.3, delay: "6.4s", duration: "6.9s" },
  { cx: 334, r: 3.1, delay: "4.9s", duration: "7.6s" },
  { cx: 48, r: 2.8, delay: "7.1s", duration: "7.3s" },
  { cx: 290, r: 2.5, delay: "7.8s", duration: "6.7s" },
] as const;

export function AnimatedTree({ ornaments, containerRef }: AnimatedTreeProps) {
  const [jumpCounts, setJumpCounts] = useState<Record<string, number>>({});

  const triggerJump = (id: string) => {
    setJumpCounts((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[380px] aspect-[360/440] select-none"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 360 440"
        data-tree-canvas="true"
        className="h-full w-full overflow-visible"
        role="img"
        aria-label="Árbol de Navidad decorado con tus doce adornos"
      >
        <defs>
          <linearGradient id="tree-trunk-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a4693f" />
            <stop offset=".5" stopColor="#744525" />
            <stop offset="1" stopColor="#462712" />
          </linearGradient>
          <linearGradient id="tree-pine-bottom" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#359164" />
            <stop offset=".5" stopColor="#1f6343" />
            <stop offset="1" stopColor="#103926" />
          </linearGradient>
          <linearGradient id="tree-pine-mid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3ea372" />
            <stop offset=".5" stopColor="#24734d" />
            <stop offset="1" stopColor="#13452d" />
          </linearGradient>
          <linearGradient id="tree-pine-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4eb884" />
            <stop offset=".5" stopColor="#2b855a" />
            <stop offset="1" stopColor="#175236" />
          </linearGradient>
          <linearGradient id="tree-star-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff7bf" />
            <stop offset=".5" stopColor="#f4c542" />
            <stop offset="1" stopColor="#b57e0e" />
          </linearGradient>
          <radialGradient id="tree-star-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fde68a" stopOpacity=".85" />
            <stop offset="1" stopColor="#f4c542" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tree-gift-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f57a82" />
            <stop offset=".5" stopColor="#d93843" />
            <stop offset="1" stopColor="#851d24" />
          </linearGradient>
          <linearGradient id="tree-gift-teal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6cd4e8" />
            <stop offset=".5" stopColor="#2692ab" />
            <stop offset="1" stopColor="#145666" />
          </linearGradient>
          <linearGradient id="tree-gift-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff0a6" />
            <stop offset=".5" stopColor="#f4c542" />
            <stop offset="1" stopColor="#a37a14" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="180" cy="418" rx="128" ry="15" fill="#000" opacity=".34" />

        {/* Trunk */}
        <g className="tree-trunk">
          <rect
            x="154"
            y="350"
            width="52"
            height="64"
            rx="8"
            fill="url(#tree-trunk-grad)"
            stroke="#14161a"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect
            x="184"
            y="353"
            width="20"
            height="58"
            rx="4"
            fill="#000"
            opacity=".2"
          />
        </g>

        {/* Gift boxes around the base of the tree */}
        <g
          stroke="#14161a"
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {/* Left red & gold gift box */}
          <rect
            x="78"
            y="376"
            width="54"
            height="40"
            rx="5"
            fill="url(#tree-gift-red)"
          />
          <rect
            x="99"
            y="376"
            width="12"
            height="40"
            fill="url(#tree-gift-gold)"
          />
          <rect
            x="74"
            y="366"
            width="62"
            height="13"
            rx="4"
            fill="url(#tree-gift-red)"
          />
          <rect
            x="99"
            y="366"
            width="12"
            height="13"
            fill="url(#tree-gift-gold)"
          />
          <path
            d="M104 366 C92 366 84 358 88 352 C92 348 102 356 104 366 Z"
            fill="url(#tree-gift-gold)"
          />
          <path
            d="M106 366 C118 366 126 358 122 352 C118 348 108 356 106 366 Z"
            fill="url(#tree-gift-gold)"
          />

          {/* Right teal & gold gift box */}
          <rect
            x="226"
            y="372"
            width="58"
            height="44"
            rx="5"
            fill="url(#tree-gift-teal)"
          />
          <rect
            x="249"
            y="372"
            width="12"
            height="44"
            fill="url(#tree-gift-gold)"
          />
          <rect
            x="222"
            y="362"
            width="66"
            height="13"
            rx="4"
            fill="url(#tree-gift-teal)"
          />
          <rect
            x="249"
            y="362"
            width="12"
            height="13"
            fill="url(#tree-gift-gold)"
          />
          <path
            d="M254 362 C242 362 234 354 238 348 C242 344 252 352 254 362 Z"
            fill="url(#tree-gift-gold)"
          />
          <path
            d="M256 362 C268 362 276 354 272 348 C268 344 258 352 256 362 Z"
            fill="url(#tree-gift-gold)"
          />

          {/* Small front-center gold & red gift box */}
          <rect
            x="196"
            y="390"
            width="42"
            height="30"
            rx="4"
            fill="url(#tree-gift-gold)"
          />
          <rect
            x="212"
            y="390"
            width="10"
            height="30"
            fill="url(#tree-gift-red)"
          />
          <rect
            x="193"
            y="382"
            width="48"
            height="10"
            rx="3.5"
            fill="url(#tree-gift-gold)"
          />
          <rect
            x="212"
            y="382"
            width="10"
            height="10"
            fill="url(#tree-gift-red)"
          />
        </g>

        {/* Bottom tier */}
        <g className="tree-tier-1">
          <path
            d="M180 212 L316 356 Q248 378 180 374 Q112 378 44 356 Z"
            fill="url(#tree-pine-bottom)"
            stroke="#14161a"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M180 218 L92 344 Q130 352 172 348 Z"
            fill="#fff"
            opacity=".08"
          />
          <path
            d="M180 216 L310 354 Q260 368 200 368 Z"
            fill="#000"
            opacity=".16"
          />
        </g>

        {/* Middle tier */}
        <g className="tree-tier-2">
          <path
            d="M180 128 L286 266 Q234 286 180 282 Q126 286 74 266 Z"
            fill="url(#tree-pine-mid)"
            stroke="#14161a"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M180 134 L112 254 Q146 262 176 258 Z"
            fill="#fff"
            opacity=".09"
          />
          <path
            d="M180 132 L281 264 Q236 276 196 276 Z"
            fill="#000"
            opacity=".15"
          />
        </g>

        {/* Top tier */}
        <g className="tree-tier-3">
          <path
            d="M180 56 L252 178 Q216 194 180 190 Q144 194 108 178 Z"
            fill="url(#tree-pine-top)"
            stroke="#14161a"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M180 64 L132 168 Q154 176 176 172 Z"
            fill="#fff"
            opacity=".11"
          />
          <path
            d="M180 62 L248 176 Q216 186 192 186 Z"
            fill="#000"
            opacity=".14"
          />
        </g>

        {/* String lights */}
        <g aria-hidden="true">
          {STRING_LIGHTS.map((light, index) => (
            <circle
              key={index}
              cx={light.cx}
              cy={light.cy}
              r="5.5"
              fill={light.fill}
              stroke="#14161a"
              strokeWidth="1.6"
              className="tree-light"
              style={{ "--light-delay": light.delay } as CSSProperties}
            />
          ))}
        </g>

        {/* Star glow, light burst, and 2.5D star */}
        <g aria-hidden="true">
          <circle
            cx="180"
            cy="46"
            r="42"
            fill="url(#tree-star-halo)"
            className="tree-star-glow"
          />
          <g className="tree-star-burst" stroke="#fde68a" strokeWidth="3.5" strokeLinecap="round">
            <line x1="180" y1="6" x2="180" y2="18" />
            <line x1="180" y1="74" x2="180" y2="86" />
            <line x1="140" y1="46" x2="152" y2="46" />
            <line x1="208" y1="46" x2="220" y2="46" />
            <line x1="152" y1="18" x2="160" y2="26" />
            <line x1="200" y1="66" x2="208" y2="74" />
            <line x1="208" y1="18" x2="200" y2="26" />
            <line x1="160" y1="66" x2="152" y2="74" />
          </g>
          <path
            d="M180 18 L188.5 35.5 L208 38.2 L194 51.8 L197.4 71 L180 61.8 L162.6 71 L166 51.8 L152 38.2 L171.5 35.5 Z"
            fill="url(#tree-star-grad)"
            stroke="#14161a"
            strokeWidth="3"
            strokeLinejoin="round"
            className="tree-star"
          />
        </g>

        {/* Gentle falling snow */}
        <g aria-hidden="true">
          {SNOWFLAKES.map((flake, index) => (
            <circle
              key={index}
              cx={flake.cx}
              cy="12"
              r={flake.r}
              fill="#f8fafc"
              className="tree-snowflake"
              style={
                {
                  "--snow-delay": flake.delay,
                  "--snow-duration": flake.duration,
                } as CSSProperties
              }
            />
          ))}
        </g>
      </svg>

      {/* 12 Interactive Collected Ornaments positioned on the tree */}
      <div className="pointer-events-none absolute inset-0">
        {ornaments.slice(0, ORNAMENT_ANCHORS.length).map((ornament, index) => {
          const anchor = ORNAMENT_ANCHORS[index];
          const jumpCount = jumpCounts[ornament.id] ?? 0;
          const dropDelay = `${(1.3 + index * 0.16).toFixed(2)}s`;
          const swayDelay = `${(3.75 + (index % 4) * 0.35).toFixed(2)}s`;

          return (
            <div
              key={ornament.id}
              data-ornament-anchor="true"
              data-left-pct={anchor.leftPct}
              data-top-pct={anchor.topPct}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${anchor.leftPct}%`,
                top: `${anchor.topPct}%`,
              }}
            >
              <div
                className="tree-ornament-drop"
                style={{ "--drop-delay": dropDelay } as CSSProperties}
              >
                <div
                  className="tree-ornament-sway"
                  style={{ "--sway-delay": swayDelay } as CSSProperties}
                >
                  <button
                    type="button"
                    onClick={() => triggerJump(ornament.id)}
                    aria-label={`Hacer saltar el adorno: ${ornament.label}`}
                    className="flex h-16 w-16 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span
                      key={jumpCount}
                      className={
                        jumpCount > 0
                          ? "tree-ornament-jump block h-14 w-14"
                          : "block h-14 w-14"
                      }
                    >
                      <OrnamentGraphic
                        ornament={ornament}
                        idPrefix={`tree-${ornament.id}`}
                        className="h-full w-full drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)]"
                      />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
