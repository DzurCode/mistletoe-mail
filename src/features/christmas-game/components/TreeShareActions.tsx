"use client";

import { useState, useSyncExternalStore, type RefObject } from "react";
import { renderTreeToPngBlob } from "@/features/christmas-game/utils/exportTreeImage";

interface TreeShareActionsProps {
  nickname: string;
  treeContainerRef: RefObject<HTMLDivElement | null>;
}

const emptySubscribe = () => () => {};

function getCanShareFilesSnapshot(): boolean {
  if (typeof navigator === "undefined" || !navigator.share) {
    return false;
  }
  try {
    const dummyFile = new File([""], "arbol.png", { type: "image/png" });
    return Boolean(navigator.canShare?.({ files: [dummyFile] }));
  } catch {
    return false;
  }
}

export function TreeShareActions({
  nickname,
  treeContainerRef,
}: TreeShareActionsProps) {
  const canShareFiles = useSyncExternalStore(
    emptySubscribe,
    getCanShareFilesSnapshot,
    () => false,
  );
  const [isBusy, setIsBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const buildPngFile = async (): Promise<File | null> => {
    const container = treeContainerRef.current;
    if (!container) {
      return null;
    }
    const blob = await renderTreeToPngBlob(container);
    return new File([blob], "arbol-navidad.png", { type: "image/png" });
  };

  const handleShare = async () => {
    if (isBusy) {
      return;
    }
    setIsBusy(true);
    setFeedback(null);

    try {
      const file = await buildPngFile();
      if (!file) {
        return;
      }

      await navigator.share({
        title: `Árbol de Navidad de ${nickname}`,
        text: "¡Mira mi árbol de Navidad!",
        files: [file],
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      setFeedback("No se pudo compartir la imagen. Prueba con descargar.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleDownload = async () => {
    if (isBusy) {
      return;
    }
    setIsBusy(true);
    setFeedback(null);

    try {
      const file = await buildPngFile();
      if (!file) {
        return;
      }

      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "arbol-navidad.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setFeedback("No se pudo generar la imagen en este navegador.");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex flex-col gap-3 sm:flex-row">
        {canShareFiles && (
          <button
            type="button"
            onClick={handleShare}
            disabled={isBusy}
            className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-crimson px-5 font-display text-base font-bold text-snow shadow-md transition-transform active:scale-95 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            Compartir árbol
          </button>
        )}

        <button
          type="button"
          onClick={handleDownload}
          disabled={isBusy}
          className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-night-card/90 px-5 font-display text-base font-bold text-gold shadow-md transition-transform active:scale-95 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Descargar imagen
        </button>
      </div>

      {feedback && (
        <p role="status" className="text-sm text-gold-soft">
          {feedback}
        </p>
      )}
    </div>
  );
}
