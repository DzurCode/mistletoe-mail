import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #173049 0%, #0b1622 100%)",
          borderRadius: 36,
        }}
      >
        <svg
          width="140"
          height="140"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="14" cy="16" r="1.8" fill="#fde68a" opacity="0.85" />
          <circle cx="50" cy="18" r="1.5" fill="#f8fafc" opacity="0.7" />
          <rect x="28.5" y="47" width="7" height="7" rx="1.5" fill="#7c4a2d" />
          <path d="M32 28L14 48H50L32 28Z" fill="#143d2b" />
          <path d="M32 21L17 39H47L32 21Z" fill="#1e5c40" />
          <path d="M32 14L21 29H43L32 14Z" fill="#2b7a55" />
          <circle cx="27" cy="34" r="2.8" fill="#d9434e" />
          <circle cx="37" cy="36" r="2.6" fill="#f4c542" />
          <circle cx="32" cy="43" r="2.8" fill="#ef535d" />
          <circle cx="23" cy="44" r="2.3" fill="#fde68a" />
          <circle cx="41" cy="44" r="2.3" fill="#d9434e" />
          <polygon
            points="32,7 34.1,11.6 39,12.2 35.4,15.6 36.3,20.4 32,18 27.7,20.4 28.6,15.6 25,12.2 29.9,11.6"
            fill="#f4c542"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
