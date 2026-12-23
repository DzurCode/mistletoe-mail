"use client";

import { useState, type FormEvent } from "react";

interface WhatsAppReplyBoxProps {
  nickname: string;
  isGeneric?: boolean;
  whatsappNumber: string;
}

export function WhatsAppReplyBox({
  nickname,
  isGeneric = false,
  whatsappNumber,
}: WhatsAppReplyBoxProps) {
  const [text, setText] = useState("");
  const trimmed = text.trim();
  const isDisabled = trimmed.length === 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed) {
      return;
    }

    const payloadText = isGeneric ? trimmed : `${nickname}: ${trimmed}`;
    const encodedText = encodeURIComponent(payloadText);
    const baseUrl = whatsappNumber
      ? `https://wa.me/${whatsappNumber}`
      : "https://wa.me/";
    const targetUrl = `${baseUrl}?text=${encodedText}`;

    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-3xl border border-snow/15 bg-night-card/85 p-5 text-left shadow-xl"
    >
      <label
        htmlFor="whatsapp-reply"
        className="block font-display text-lg font-semibold text-gold"
      >
        Déjame un mensajito{" "}
        <span className="font-body text-sm font-normal text-snow-muted">
          (opcional)
        </span>
      </label>

      <textarea
        id="whatsapp-reply"
        rows={3}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Escribe lo que quieras contarme..."
        className="mt-3 w-full resize-none rounded-2xl border border-snow/20 bg-night-deep/80 px-4 py-3 text-base text-snow placeholder:text-snow-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      />

      <button
        type="submit"
        disabled={isDisabled}
        className="mt-4 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-pine-light px-6 font-display text-lg font-bold text-snow shadow-md transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        Enviar por WhatsApp
      </button>
    </form>
  );
}
