"use client";

import { GiftSvg } from "./ornaments/GiftSvg";

interface StartScreenProps {
  nickname: string;
  isGeneric?: boolean;
  onStart: () => void;
}

export function StartScreen({
  nickname,
  isGeneric = false,
  onStart,
}: StartScreenProps) {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full max-w-sm rounded-3xl border border-snow/15 bg-night-card/85 p-8 shadow-2xl">
        <div className="mx-auto h-24 w-24">
          <GiftSvg idPrefix="start-gift" />
        </div>

        <p className="mt-4 text-sm font-semibold tracking-wider text-gold uppercase">
          Especial de Navidad
        </p>

        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-snow">
          {isGeneric ? "¡Feliz Navidad!" : `¡Hola, ${nickname}!`}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-snow-muted">
          Toca los 12 adornos flotantes para atraparlos, leer tu mensaje y armar
          tu árbol navideño.
        </p>

        <button
          type="button"
          onClick={onStart}
          className="mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-crimson px-6 font-display text-xl font-bold text-snow shadow-lg transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Jugar
        </button>
      </div>
    </section>
  );
}
