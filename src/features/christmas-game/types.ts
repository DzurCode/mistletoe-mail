export type BuiltInOrnamentId =
  | "santa"
  | "turkey"
  | "gingerbread"
  | "bell"
  | "gift"
  | "candy-cane"
  | "snowman"
  | "hot-chocolate"
  | "ornament"
  | "sock"
  | "candle"
  | "reindeer";

export type GameOrnament =
  | {
      id: string;
      label: string;
      kind: "image";
      src: string;
      enlargeOnPop?: boolean;
    }
  | {
      id: string;
      label: string;
      kind: "inline";
      svgId: BuiltInOrnamentId;
      enlargeOnPop?: boolean;
    };

export interface RecipientPayload {
  nickname: string;
  isGeneric?: boolean;
  message: string;
  finalGreeting: string;
  objects: GameOrnament[];
}

export type GameStage = "start" | "playing" | "message" | "tree";
