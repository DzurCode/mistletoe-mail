import {
  GENERIC_RECIPIENT,
  RECIPIENTS_BY_CODE,
} from "@/content/recipients";
import type { RecipientPayload } from "./types";

/**
 * Resolves a recipient on the server from the `?to=` query parameter.
 * Missing or unknown codes resolve to the generic Christmas experience.
 * Returns only the matched recipient so other entries never reach the client.
 */
export function getRecipientByCode(
  code: string | string[] | undefined,
): RecipientPayload {
  if (typeof code !== "string") {
    return GENERIC_RECIPIENT;
  }

  const normalized = code.trim().toLowerCase();
  if (!normalized) {
    return GENERIC_RECIPIENT;
  }

  return RECIPIENTS_BY_CODE[normalized] ?? GENERIC_RECIPIENT;
}
