import Image from "next/image";
import type { GameOrnament } from "@/features/christmas-game/types";
import { BaubleSvg } from "./BaubleSvg";
import { BellSvg } from "./BellSvg";
import { CandleSvg } from "./CandleSvg";
import { CandyCaneSvg } from "./CandyCaneSvg";
import { GiftSvg } from "./GiftSvg";
import { GingerbreadSvg } from "./GingerbreadSvg";
import { HotChocolateSvg } from "./HotChocolateSvg";
import { ReindeerSvg } from "./ReindeerSvg";
import { SantaSvg } from "./SantaSvg";
import { SnowmanSvg } from "./SnowmanSvg";
import { StockingSvg } from "./StockingSvg";
import { TurkeySvg } from "./TurkeySvg";

interface OrnamentGraphicProps {
  ornament: GameOrnament;
  className?: string;
  idPrefix?: string;
}

export function OrnamentGraphic({
  ornament,
  className = "h-full w-full",
  idPrefix,
}: OrnamentGraphicProps) {
  if (ornament.kind === "image") {
    return (
      <Image
        src={ornament.src}
        alt=""
        width={112}
        height={112}
        unoptimized
        draggable={false}
        className={`${className} pointer-events-none select-none object-contain`}
      />
    );
  }

  const prefix = idPrefix ?? ornament.id;

  switch (ornament.svgId) {
    case "santa":
      return <SantaSvg className={className} idPrefix={prefix} />;
    case "turkey":
      return <TurkeySvg className={className} idPrefix={prefix} />;
    case "gingerbread":
      return <GingerbreadSvg className={className} idPrefix={prefix} />;
    case "bell":
      return <BellSvg className={className} idPrefix={prefix} />;
    case "gift":
      return <GiftSvg className={className} idPrefix={prefix} />;
    case "candy-cane":
      return <CandyCaneSvg className={className} idPrefix={prefix} />;
    case "snowman":
      return <SnowmanSvg className={className} idPrefix={prefix} />;
    case "hot-chocolate":
      return <HotChocolateSvg className={className} idPrefix={prefix} />;
    case "ornament":
      return <BaubleSvg className={className} idPrefix={prefix} />;
    case "sock":
      return <StockingSvg className={className} idPrefix={prefix} />;
    case "candle":
      return <CandleSvg className={className} idPrefix={prefix} />;
    case "reindeer":
      return <ReindeerSvg className={className} idPrefix={prefix} />;
  }
}
