const DEFAULT_WHATSAPP_MESSAGE =
  "Halo Athalla Farm, saya ingin menanyakan ketersediaan Melon Inthanon.";

/**
 * Normalizes NEXT_PUBLIC_WHATSAPP_NUMBER into an international digits-only format
 * suitable for https://wa.me/<number>. Returns null when unset or invalid.
 */
export function normalizeWhatsAppNumber(rawNumber: string | undefined): string | null {
  if (!rawNumber) {
    return null;
  }

  const trimmed = rawNumber.trim();
  if (!trimmed) {
    return null;
  }

  // Strip common formatting characters (+, spaces, hyphens, parentheses)
  const digitsOnly = trimmed.replace(/[^\d]/g, "");

  // Require at least 8 digits and no more than 15 digits (E.164 max length)
  if (digitsOnly.length < 8 || digitsOnly.length > 15) {
    return null;
  }

  // Handle common Indonesian local prefix "08..." -> "628..."
  if (digitsOnly.startsWith("0")) {
    return `62${digitsOnly.slice(1)}`;
  }

  return digitsOnly;
}

export function getWhatsAppInquiryUrl(
  rawNumber: string | undefined = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string | null {
  const normalized = normalizeWhatsAppNumber(rawNumber);
  if (!normalized) {
    return null;
  }

  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${normalized}?${params.toString()}`;
}
