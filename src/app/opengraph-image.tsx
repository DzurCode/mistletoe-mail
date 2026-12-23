import { ImageResponse } from "next/og";

export const alt = "Mistletoe Mail — Especial de Navidad";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 72px",
          background:
            "linear-gradient(135deg, #0b1622 0%, #173049 55%, #132638 100%)",
          color: "#f8fafc",
          position: "relative",
        }}
      >
        {/* Subtle outer festive frame */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            borderRadius: 32,
            border: "2px solid rgba(244, 197, 66, 0.25)",
            display: "flex",
          }}
        />

        {/* Decorative stars */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 84,
            width: 8,
            height: 8,
            borderRadius: 999,
            background: "#fde68a",
            opacity: 0.75,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 90,
            right: 430,
            width: 6,
            height: 6,
            borderRadius: 999,
            background: "#f8fafc",
            opacity: 0.65,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 72,
            left: 520,
            width: 10,
            height: 10,
            borderRadius: 999,
            background: "#f4c542",
            opacity: 0.55,
            display: "flex",
          }}
        />

        {/* Left Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            maxWidth: 660,
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(244, 197, 66, 0.14)",
              border: "1px solid rgba(244, 197, 66, 0.4)",
              color: "#f4c542",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Especial de Navidad
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              color: "#f8fafc",
            }}
          >
            Mistletoe Mail
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#cbd5e1",
              fontWeight: 500,
            }}
          >
            Toca los 12 adornos flotantes para atraparlos, lee tu mensaje
            personalizado y arma tu árbol navideño.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginTop: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 28px",
                borderRadius: 16,
                background: "#d9434e",
                color: "#f8fafc",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              Abrir regalo
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 22,
                color: "#fde68a",
                fontWeight: 600,
              }}
            >
              Minijuego interactivo
            </div>
          </div>
        </div>

        {/* Right Illustration */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 360,
            height: 440,
            borderRadius: 36,
            background: "rgba(23, 46, 68, 0.72)",
            border: "1px solid rgba(248, 250, 252, 0.14)",
          }}
        >
          <svg
            width="280"
            height="340"
            viewBox="0 0 280 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Star glow */}
            <circle cx="140" cy="48" r="32" fill="#f4c542" opacity="0.18" />

            {/* Tree trunk */}
            <rect
              x="122"
              y="264"
              width="36"
              height="40"
              rx="6"
              fill="#7c4a2d"
            />

            {/* Tree tiers */}
            <path d="M140 152L46 270H234L140 152Z" fill="#143d2b" />
            <path d="M140 106L66 208H214L140 106Z" fill="#1e5c40" />
            <path d="M140 64L88 144H192L140 64Z" fill="#2b7a55" />

            {/* String lights */}
            <circle cx="118" cy="128" r="5" fill="#fde68a" />
            <circle cx="160" cy="124" r="5" fill="#ef535d" />
            <circle cx="98" cy="186" r="5" fill="#f4c542" />
            <circle cx="182" cy="188" r="5" fill="#60d5f5" />
            <circle cx="82" cy="248" r="5" fill="#fde68a" />
            <circle cx="198" cy="250" r="5" fill="#ef535d" />

            {/* Ornaments */}
            <circle cx="140" cy="120" r="11" fill="#d9434e" />
            <circle cx="112" cy="168" r="12" fill="#f4c542" />
            <circle cx="166" cy="172" r="12" fill="#ef535d" />
            <circle cx="100" cy="232" r="13" fill="#60d5f5" />
            <circle cx="142" cy="222" r="13" fill="#fde68a" />
            <circle cx="182" cy="234" r="13" fill="#d9434e" />

            {/* Top Star */}
            <polygon
              points="140,22 148,40 168,42 153,55 157,74 140,64 123,74 127,55 112,42 132,40"
              fill="#f4c542"
            />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
