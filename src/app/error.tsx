"use client";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-12 text-center">
      <div className="w-full max-w-sm rounded-3xl border border-snow/15 bg-night-card/90 p-8 shadow-2xl">
        <h1 className="font-display text-2xl font-bold text-gold">
          Algo salió mal
        </h1>
        <p className="mt-3 text-base text-snow-muted">
          No pudimos cargar tu regalo navideño en este momento.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-crimson px-6 font-display text-lg font-semibold text-snow transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}
