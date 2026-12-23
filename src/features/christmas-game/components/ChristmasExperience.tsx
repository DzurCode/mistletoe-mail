"use client";

import { useEffect, useRef, useState } from "react";
import { FINAL_GREETINGS, GENERIC_MESSAGES } from "@/content/greetings";
import { MusicBoxPlayer } from "@/features/christmas-game/audio/musicBox";
import type {
  GameOrnament,
  GameStage,
  RecipientPayload,
} from "@/features/christmas-game/types";
import { FestiveBackground } from "./FestiveBackground";
import { MessageScreen } from "./MessageScreen";
import { MuteButton } from "./MuteButton";
import { PopGameScreen } from "./PopGameScreen";
import { StartScreen } from "./StartScreen";
import { TreeScreen } from "./TreeScreen";

interface ChristmasExperienceProps {
  recipient: RecipientPayload;
  whatsappNumber: string;
}

function pickRandom(messages: readonly string[], fallback: string): string {
  if (messages.length === 0) {
    return fallback;
  }
  return messages[Math.floor(Math.random() * messages.length)] ?? fallback;
}

export function ChristmasExperience({
  recipient,
  whatsappNumber,
}: ChristmasExperienceProps) {
  const [stage, setStage] = useState<GameStage>("start");
  const [isMuted, setIsMuted] = useState(false);
  const [collected, setCollected] = useState<GameOrnament[]>([]);
  const [randomFirstMessage, setRandomFirstMessage] = useState(
    recipient.message,
  );
  const [randomFinalGreeting, setRandomFinalGreeting] = useState(
    recipient.finalGreeting,
  );
  const playerRef = useRef<MusicBoxPlayer | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (recipient.isGeneric) {
        setRandomFirstMessage(pickRandom(GENERIC_MESSAGES, recipient.message));
      } else {
        setRandomFirstMessage(recipient.message);
      }
      setRandomFinalGreeting(
        pickRandom(FINAL_GREETINGS, recipient.finalGreeting),
      );
    }, 0);

    return () => window.clearTimeout(id);
  }, [recipient.isGeneric, recipient.message, recipient.finalGreeting]);

  useEffect(() => {
    const player = new MusicBoxPlayer();
    playerRef.current = player;

    return () => {
      player.stop();
      playerRef.current = null;
    };
  }, []);

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      playerRef.current?.setMuted(nextMuted);
      return nextMuted;
    });
  };

  const handleStart = () => {
    playerRef.current?.setMuted(isMuted);
    playerRef.current?.start();
    setStage("playing");
  };

  const handlePopChime = (count: number) => {
    playerRef.current?.playPopChime(count);
  };

  const handleGameComplete = (items: GameOrnament[]) => {
    setCollected(items);
    setStage("message");
  };

  const handleContinueToTree = () => {
    setStage("tree");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden">
      <FestiveBackground />
      <MuteButton isMuted={isMuted} onToggle={handleToggleMute} />

      <div className="relative z-10">
        {stage === "start" && (
          <StartScreen
            nickname={recipient.nickname}
            isGeneric={recipient.isGeneric}
            onStart={handleStart}
          />
        )}

        {stage === "playing" && (
          <PopGameScreen
            objects={recipient.objects}
            onPopChime={handlePopChime}
            onComplete={handleGameComplete}
          />
        )}

        {stage === "message" && (
          <MessageScreen
            nickname={recipient.nickname}
            isGeneric={recipient.isGeneric}
            message={randomFirstMessage}
            onContinue={handleContinueToTree}
          />
        )}

        {stage === "tree" && (
          <TreeScreen
            nickname={recipient.nickname}
            isGeneric={recipient.isGeneric}
            finalGreeting={randomFinalGreeting}
            ornaments={collected.length > 0 ? collected : recipient.objects}
            whatsappNumber={whatsappNumber}
          />
        )}
      </div>
    </main>
  );
}
