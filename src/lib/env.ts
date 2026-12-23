/**
 * Server-side environment helper.
 * Reads optional WHATSAPP_NUMBER and strips non-digit characters.
 */
export function getWhatsAppNumber(): string {
  const raw = process.env.WHATSAPP_NUMBER ?? "";
  return raw.replace(/\D/g, "");
}
