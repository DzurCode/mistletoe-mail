import type { Metadata } from "next";
import { Fredoka, Geist_Mono, Nunito } from "next/font/google";
import "@/styles/globals.css";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

function getMetadataBase(): URL {
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();

  if (vercelHost) {
    try {
      return new URL(
        vercelHost.startsWith("http") ? vercelHost : `https://${vercelHost}`,
      );
    } catch {
      return new URL("http://localhost:3000");
    }
  }

  return new URL("http://localhost:3000");
}

const siteTitle = "Mistletoe Mail — Especial de Navidad";
const siteDescription =
  "Toca los 12 adornos flotantes para atraparlos, lee tu mensaje personalizado y arma tu árbol navideño.";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "es_PE",
    siteName: "Mistletoe Mail",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fredoka.variable} ${nunito.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-night-deep text-snow font-body selection:bg-gold/30 selection:text-snow">
        {children}
        <footer className="relative z-10 py-4 text-center text-xs text-snow-muted/60">
          © 2026{" "}
          <a
            href="https://etheriadev.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-snow-muted/40 underline-offset-2 transition-colors hover:text-snow"
          >
            EtheriaDev
          </a>
          . All rights reserved.
        </footer>
      </body>
    </html>
  );
}
