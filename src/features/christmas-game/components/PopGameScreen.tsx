"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { GameOrnament } from "@/features/christmas-game/types";
import { OrnamentGraphic } from "./ornaments/OrnamentGraphic";

interface PopGameScreenProps {
  objects: GameOrnament[];
  onPopChime: (count: number) => void;
  onComplete: (collected: GameOrnament[]) => void;
}

interface SlotPosition {
  leftPct: number;
  topPct: number;
  floatClass: "animate-float-a" | "animate-float-b";
  floatDelay: string;
}

interface BurstEffect {
  id: number;
  leftPct: number;
  topPct: number;
}

const MAX_ACTIVE_SLOTS = 5;

// 5 well-spaced slots designed for 360x640 mobile screens without overlap or edge clipping
const SLOT_POSITIONS: readonly SlotPosition[] = [
  { leftPct: 24, topPct: 18, floatClass: "animate-float-a", floatDelay: "0s" },
  { leftPct: 74, topPct: 22, floatClass: "animate-float-b", floatDelay: "0.4s" },
  { leftPct: 50, topPct: 48, floatClass: "animate-float-a", floatDelay: "0.9s" },
  { leftPct: 24, topPct: 76, floatClass: "animate-float-b", floatDelay: "0.2s" },
  { leftPct: 75, topPct: 78, floatClass: "animate-float-a", floatDelay: "0.65s" },
];

const BURST_PARTICLES = [
  { x: "-38px", y: "-28px", color: "#f4c542", shape: "rounded-full" },
  { x: "38px", y: "-26px", color: "#ef535d", shape: "rounded-sm" },
  { x: "-44px", y: "14px", color: "#60d5f5", shape: "rounded-sm" },
  { x: "44px", y: "16px", color: "#fde68a", shape: "rounded-full" },
  { x: "0px", y: "-46px", color: "#f8fafc", shape: "rounded-full" },
  { x: "-20px", y: "42px", color: "#ef535d", shape: "rounded-full" },
  { x: "22px", y: "40px", color: "#f4c542", shape: "rounded-sm" },
  { x: "0px", y: "46px", color: "#60d5f5", shape: "rounded-full" },
] as const;

export function PopGameScreen({
  objects,
  onPopChime,
  onComplete,
}: PopGameScreenProps) {
  const total = objects.length;

  const [slots, setSlots] = useState<Array<GameOrnament | null>>(() =>
    SLOT_POSITIONS.map((_, idx) => objects[idx] ?? null),
  );
  const [nextQueueIndex, setNextQueueIndex] = useState(() =>
    Math.min(MAX_ACTIVE_SLOTS, objects.length),
  );
  const [collected, setCollected] = useState<GameOrnament[]>([]);
  const [bursts, setBursts] = useState<BurstEffect[]>([]);
  const [enlargedOrnament, setEnlargedOrnament] = useState<GameOrnament | null>(
    null,
  );

  const burstIdRef = useRef(0);
  const completionTimeoutRef = useRef<number | null>(null);
  const burstTimeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const burstTimeouts = burstTimeoutsRef.current;
    return () => {
      if (completionTimeoutRef.current !== null) {
        window.clearTimeout(completionTimeoutRef.current);
      }
      burstTimeouts.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleCloseEnlarged = () => {
    setEnlargedOrnament(null);
    if (collected.length >= total) {
      onComplete(collected);
    }
  };

  useEffect(() => {
    if (!enlargedOrnament) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEnlargedOrnament(null);
        if (collected.length >= total) {
          onComplete(collected);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enlargedOrnament, collected, total, onComplete]);

  const handlePop = (slotIndex: number) => {
    if (enlargedOrnament) {
      return;
    }
    const target = slots[slotIndex];
    if (!target) {
      return;
    }

    const pos = SLOT_POSITIONS[slotIndex];
    const burstId = ++burstIdRef.current;
    setBursts((prev) => [
      ...prev,
      { id: burstId, leftPct: pos.leftPct, topPct: pos.topPct },
    ]);

    const cleanupId = window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 520);
    burstTimeoutsRef.current.push(cleanupId);

    const nextObject = objects[nextQueueIndex] ?? null;
    setSlots((prev) =>
      prev.map((item, idx) => (idx === slotIndex ? nextObject : item)),
    );
    if (nextObject) {
      setNextQueueIndex((prev) => prev + 1);
    }

    const nextCollected = [...collected, target];
    setCollected(nextCollected);
    onPopChime(nextCollected.length);

    if (target.enlargeOnPop) {
      setEnlargedOrnament(target);
      return;
    }

    if (nextCollected.length >= total) {
      completionTimeoutRef.current = window.setTimeout(() => {
        onComplete(nextCollected);
      }, 480);
    }
  };

  const progressPct = total > 0 ? Math.round((collected.length / total) * 100) : 0;

  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-5 pb-6">
      {/* Top HUD */}
      <header className="pr-16">
        <div className="flex items-baseline justify-between gap-2">
          <h1 className="font-display text-xl font-bold text-snow">
            Atrapa los adornos
          </h1>
          <p
            aria-live="polite"
            className="font-display text-lg font-bold text-gold tabular-nums"
          >
            {collected.length}/{total}
          </p>
        </div>

        <div
          className="mt-2 h-3 w-full overflow-hidden rounded-full bg-night-card ring-1 ring-snow/15"
          role="progressbar"
          aria-valuenow={collected.length}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label="Progreso de adornos atrapados"
        >
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-crimson to-gold transition-transform duration-300"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </header>

      {/* Floating playfield */}
      <div className="relative mt-4 flex-1 min-h-[430px] w-full overflow-hidden rounded-3xl border border-snow/10 bg-night-mid/60 shadow-inner">
        {slots.map((ornament, slotIndex) => {
          if (!ornament) {
            return null;
          }
          const pos = SLOT_POSITIONS[slotIndex];

          return (
            <div
              key={ornament.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${pos.leftPct}%`,
                top: `${pos.topPct}%`,
              }}
            >
              <div className="animate-float-spawn">
                <div
                  className={pos.floatClass}
                  style={{ animationDelay: pos.floatDelay }}
                >
                  <button
                    type="button"
                    onClick={() => handlePop(slotIndex)}
                    aria-label={`Atrapar ${ornament.label}`}
                    className="flex h-28 w-28 items-center justify-center rounded-full p-2 transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-32 sm:w-32"
                  >
                    <OrnamentGraphic
                      ornament={ornament}
                      idPrefix={`game-${ornament.id}`}
                      className="h-24 w-24 drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)] sm:h-28 sm:w-28"
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Burst particles on pop */}
        {bursts.map((burst) => (
          <div
            key={burst.id}
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${burst.leftPct}%`, top: `${burst.topPct}%` }}
          >
            <span className="animate-pop-ring absolute -top-7 -left-7 block h-14 w-14 rounded-full border-2 border-gold" />
            {BURST_PARTICLES.map((particle, idx) => (
              <span
                key={idx}
                className={`animate-burst-particle absolute -top-1.5 -left-1.5 block h-3 w-3 ${particle.shape}`}
                style={
                  {
                    backgroundColor: particle.color,
                    "--burst-x": particle.x,
                    "--burst-y": particle.y,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-sm text-snow-muted">
        Toca cada objeto para guardarlo en tu árbol.
      </p>

      {enlargedOrnament && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedOrnament.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-night-deep/85 p-6 backdrop-blur-sm"
        >
          <div className="animate-float-spawn flex w-full max-w-sm flex-col items-center rounded-3xl border border-gold/30 bg-night-card p-6 text-center shadow-2xl">
            {enlargedOrnament.kind === "image" ? (
              <Image
                src={enlargedOrnament.src}
                alt={enlargedOrnament.label}
                width={300}
                height={380}
                unoptimized
                className="h-auto max-h-[60dvh] w-full max-w-[280px] object-contain drop-shadow-xl"
              />
            ) : (
              <div className="h-64 w-64">
                <OrnamentGraphic
                  ornament={enlargedOrnament}
                  idPrefix={`enlarged-${enlargedOrnament.id}`}
                />
              </div>
            )}

            <button
              type="button"
              autoFocus
              onClick={handleCloseEnlarged}
              className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-crimson px-6 font-display text-lg font-bold text-snow shadow-lg transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Continuar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
