"use client";

import { useRef } from "react";
import type { GameOrnament } from "@/features/christmas-game/types";
import { AnimatedTree } from "./AnimatedTree";
import { CodeSignature } from "./CodeSignature";
import { TreeShareActions } from "./TreeShareActions";
import { WhatsAppReplyBox } from "./WhatsAppReplyBox";

interface TreeScreenProps {
  nickname: string;
  isGeneric?: boolean;
  finalGreeting: string;
  ornaments: GameOrnament[];
  whatsappNumber: string;
}

export function TreeScreen({
  nickname,
  isGeneric = false,
  finalGreeting,
  ornaments,
  whatsappNumber,
}: TreeScreenProps) {
  const treeContainerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center gap-6 px-5 pt-14 pb-12 text-center">
      <header className="space-y-1">
        <p className="font-display text-sm font-semibold tracking-wider text-gold uppercase">
          {isGeneric ? "Tu árbol de Navidad" : `Tu árbol, ${nickname}`}
        </p>
        <h1 className="font-display text-3xl font-bold text-snow">
          ¡Feliz Navidad!
        </h1>
      </header>

      <div className="w-full">
        <AnimatedTree
          ornaments={ornaments}
          containerRef={treeContainerRef}
        />
        <p className="mt-2 text-sm text-snow-muted">
          Toca cualquier adorno para verlo saltar.
        </p>
      </div>

      <div className="w-full rounded-3xl border border-gold/25 bg-night-card/85 p-6 shadow-xl">
        <p className="font-body text-lg leading-relaxed font-semibold text-snow">
          {finalGreeting}
        </p>
      </div>

      <TreeShareActions
        nickname={nickname}
        treeContainerRef={treeContainerRef}
      />

      <WhatsAppReplyBox
        nickname={nickname}
        isGeneric={isGeneric}
        whatsappNumber={whatsappNumber}
      />

      <CodeSignature />
    </section>
  );
}
