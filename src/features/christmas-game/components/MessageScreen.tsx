"use client";

import { SantaSvg } from "./ornaments/SantaSvg";

interface MessageScreenProps {
  nickname: string;
  isGeneric?: boolean;
  message: string;
  onContinue: () => void;
}

export function MessageScreen({
  nickname,
  isGeneric = false,
  message,
  onContinue,
}: MessageScreenProps) {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full max-w-md rounded-3xl border border-gold/30 bg-night-card/90 p-8 shadow-2xl">
        <div className="mx-auto mb-4 h-24 w-24">
          <SantaSvg idPrefix="message-santa" />
        </div>

        <p className="font-display text-sm font-semibold tracking-wider text-gold uppercase">
          {isGeneric ? "Para ti" : `Para ${nickname}`}
        </p>

        <blockquote className="mt-5 font-body text-2xl leading-snug font-bold text-snow break-words">
          {message}
        </blockquote>

        <button
          type="button"
          onClick={onContinue}
          className="mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-crimson px-6 font-display text-xl font-bold text-snow shadow-lg transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Continuar
        </button>
      </div>
    </section>
  );
}
